import {definitions, transacciones} from "./catalogos.js";

const $id = id => document.getElementById(id);
const apiBase = "/api/v1/";
let session, profile, renewal, current, revision = 0;
let saveAction;
const allowed = permission => profile?.permisos.includes(permission);
function node(tag, value, css) {
  const item = document.createElement(tag);
  if (value != null) item.textContent = String(value);
  if (css) item.className = css;
  return item;
}
function action(label, handler, css) {
  const item = node("button", label, css);
  item.type = "button";
  item.onclick = async () => {
    item.disabled = true;
    try { await handler(); } catch (err) { $id("notice").textContent = err.message; }
    finally { item.disabled = false; }
  };
  return item;
}
function reset() {
  revision++; session = null; profile = null; current = null;
  $id("workspace").hidden = true; $id("access").hidden = false;
  $id("login").reset(); $id("surface").replaceChildren(); $id("editor").close();
}
async function send(url, method, data, token) {
  return window.jQuery.ajax({url, method, data: data === undefined ? undefined : JSON.stringify(data),
    contentType: data === undefined ? undefined : "application/json", headers:token?{Authorization:"Bearer "+token}:{}});
}
async function renewed(previous) {
  if (!session) throw new Error("Vuelve a iniciar sesión.");
  if (session !== previous) return;
  if (!renewal) renewal = (async () => {
    try { const next = await send(apiBase+"auth/refresh","POST",{refreshToken:previous.refreshToken});
      if (session === previous) session = next;
    } catch { if (session === previous) reset(); throw new Error("La sesión terminó. Vuelve a ingresar."); }
    finally { renewal = null; }
  })();
  await renewal;
}
async function api(path,method="GET",data) {
  const before = session;
  try { return await send(apiBase+path,method,data,before?.accessToken); }
  catch (err) {
    if (err.status === 401 && before) {
      await renewed(before);
      if (session) return apiRetry(path,method,data);
    }
    throw new Error(err.responseJSON?.mensaje || "No se pudo completar la operación ("+(err.status||"sin conexión")+").");
  }
}
async function apiRetry(path,method,data) {
  try { return await send(apiBase+path,method,data,session.accessToken); }
  catch(err) { throw new Error(err.responseJSON?.mensaje || "La solicitud no se pudo completar."); }
}
async function archivo(url) {
  const before = session;
  let result = await fetch(url,{headers:{Authorization:"Bearer "+before.accessToken}});
  if(result.status===401) {
    await renewed(before);
    result=await fetch(url,{headers:{Authorization:"Bearer "+session.accessToken}});
  }
  if (!result.ok) throw new Error("No se pudo abrir el informe ("+result.status+").");
  return result;
}
function grid(labels, rows) {
  const panel=node("div",null,"panel");
  const table=node("table",null,"grid"); const head=table.createTHead().insertRow();
  for(const label of labels) {const th=node("th",label);th.scope="col";head.append(th);}
  const body=table.createTBody();
  for (const values of rows) {const row=body.insertRow();for (const val of values) {
    const cell=row.insertCell(); if (val instanceof Node) cell.append(val); else cell.textContent=val??"—";
  }}
  panel.append(table);
  if (!rows.length) panel.append(node("p","No hay registros para esta consulta.","empty"));
  return panel;
}
const views=[
  ["stock","Existencias","INVENTARIO_VER","Consulta el saldo disponible por producto y almacén."],
  ["ops","Operaciones","INVENTARIO_GESTIONAR","Registra entradas y traslados de mercancía."],
  ["hist","Movimientos","INVENTARIO_VER","Revisa el origen, destino y responsable de cada registro."],
  ["cat","Catálogos","INVENTARIO_VER","Administra las sedes, almacenes, categorías y productos."],
  ["users","Administración","USUARIOS_VER","Consulta los usuarios y gestiona el acceso por permisos."],
  ["reports","Reportes","INVENTARIO_VER","Consulta el informe de saldos o descarga una copia en Excel."]
];
async function show(key, tab) {
  const seq=++revision; current=key;
  const view=views.find(v=>v[0]===key);
  $id("title").textContent=view[1];$id("intro").textContent=view[3];$id("notice").textContent="";
  for(const button of $id("nav").children) button.classList.toggle("active",button.dataset.view===key);
  const out=node("div");$id("surface").replaceChildren(node("p","Cargando…"));
  try {
    if(key==="stock") await stock(out);
    if(key==="hist") await history(out);
    if(key==="ops") {
      const tools=node("div",null,"tools");
      for(const [kind,title] of [["entradas","Entrada"],["traslados","Traslado"]])
        tools.append(action(title,()=>edit(title,transacciones[kind],{},async data=>{
          const item=await api("inventario/"+kind,"POST",data);
          await show("hist");$id("notice").textContent="Movimiento n.º "+item.id+" registrado.";
        })));
      out.append(tools,node("p","Una entrada aumenta el saldo del destino. Un traslado mueve unidades entre dos almacenes del mismo producto."));
    }
    if(key==="cat") await catalog(out,tab||"productos",["productos","categorias","almacenes","sedes"]);
    if(key==="users") await catalog(out,tab||"usuarios",allowed("ROLES_GESTIONAR")?["usuarios","roles"]:["usuarios"]);
    if(key==="reports"){
      const tools=node("div",null,"tools"),holder=node("div");
      tools.append(action("Ver informe",async()=>{
        const response=await archivo("/informe.xhtml");const frame=node("iframe");frame.id="printFrame";frame.title="Informe de existencias";frame.setAttribute("sandbox","allow-same-origin allow-modals");frame.srcdoc=await response.text();
        holder.replaceChildren(frame,action("Imprimir o guardar PDF",()=>frame.contentWindow.print(),"secondary"));
      }),action("Descargar Excel",async()=>{
        const response=await archivo(apiBase+"reportes/existencias.xlsx"),url=URL.createObjectURL(await response.blob());
        const link=node("a");link.href=url;link.download="Existencias.xlsx";link.click();setTimeout(()=>URL.revokeObjectURL(url),3000);
      },"secondary"));out.append(tools,holder);
    }
    if(seq===revision)$id("surface").replaceChildren(out);
  } catch(err){if(seq===revision){$id("surface").replaceChildren();$id("notice").textContent=err.message;}}
}
async function stock(out){
  const rows=await api("inventario");
  const stats=node("div",null,"stats");
  for(const [value,label] of [[rows.length,"Saldos registrados"],[new Set(rows.map(x=>x.almacenId)).size,"Almacenes con saldo registrado"],[rows.filter(x=>x.critico).length,"Saldos por reponer"]]){
    const stat=node("div",null,"stat");stat.append(node("b",value),node("span",label));stats.append(stat);
  }
  const tools=node("div",null,"tools"),search=node("input"),filter=node("label"),check=node("input"),holder=node("div");
  search.placeholder="Buscar producto o almacén";search.setAttribute("aria-label",search.placeholder);check.type="checkbox";
  filter.append(check," Solo por reponer");tools.append(search,filter,action("Actualizar",()=>show("stock"),"secondary"));
  const draw=()=>{const query=search.value.toLocaleLowerCase("es").trim();
    const filtered=rows.filter(x=>(!check.checked ||x.critico)&&[x.codigo,x.producto,x.almacen].join(" ").toLocaleLowerCase("es").includes(query));
    holder.replaceChildren(grid(["Código","Producto","Almacén","Saldo","Mínimo","Estado"],filtered.map(x=>[x.codigo,x.producto,x.almacen,x.cantidad,x.stockMinimo,node("span",x.critico?"Reponer":"Disponible","status"+(x.critico?" warn":""))])));
  };search.oninput=draw;check.onchange=draw;draw();out.append(stats,tools,holder);
}
async function history(out){
  const [moves,products,stores]=await Promise.all(["inventario/movimientos","productos","almacenes"].map(k=>api(k)));
  const names=rows=>new Map(rows.map(x=>[x.id,x.nombre]));
  const pp=names(products),ss=names(stores);const name=(map,id)=>id==null?"—":map.get(id)||"ID "+id+" (archivado)";
  out.append(grid(["N.º","Fecha","Tipo","Producto","Origen → destino","Cant.","Motivo","Responsable"],moves.map(x=>[x.id,x.fecha.replace("T"," ").slice(0,16),x.tipo,name(pp,x.productoId),name(ss,x.origenId)+" → "+name(ss,x.destinoId),x.cantidad,x.motivo,x.responsable])));
}
async function catalog(out,key,tabs){
  const spec=definitions[key], rows=await api(key),nav=node("div",null,"tools");
  const change=t=>show(current,t);
  for(const t of tabs)nav.append(action(definitions[t].label,()=>change(t),t===key?"":"secondary"));
  out.append(nav);
  const writable=key==="usuarios"?allowed("USUARIOS_CREAR"):key==="roles"?allowed("ROLES_GESTIONAR"):allowed("INVENTARIO_GESTIONAR");
  const form=(row={})=>edit((row.id?"Editar ":"Crear ")+spec.single,spec.fields,row,async data=>{
    await api(key+(row.id?"/"+row.id:""),row.id?"PUT":"POST",data);await change(key);$id("notice").textContent="Cambios guardados.";
  });
  if(writable)out.append(action("Crear "+spec.single,()=>form()));
  const cols=spec.fields.filter(f=>f.key!=="password");
  const refs={};
  for(const f of cols.filter(f=>f.source && !f.multiple && !(key==="usuarios"&&!allowed("ROLES_GESTIONAR"))))
    refs[f.key]=new Map((await api(f.source)).map(x=>[x.id,x.nombre]));
  const values=rows.map(row=>{
    const cells=cols.map(f=>{
      if(f.multiple)return (row.permisos||[]).map(p=>p.nombre).sort().join(", ");
      if(f.type==="checkbox")return row[f.key]?"Sí":"No";
      if(f.source)return refs[f.key]?.get(row[f.key])||row.rolNombre||row[f.key];
      return row[f.key];
    });
    if(writable){const acts=node("span");acts.append(action("Editar",()=>form(row),"line"),action(["productos","almacenes"].includes(key)?"Archivar":"Eliminar",async()=>{
      if(!confirm("¿Confirmas la operación sobre "+(row.nombre||row.id)+"?"))return;
      await api(key+"/"+row.id,"DELETE");await change(key);$id("notice").textContent="Registro actualizado.";
    },"line"));cells.push(acts);}return cells;
  });out.append(grid([...cols.map(f=>f.label),...(writable?["Acciones"]:[])],values));
}
async function edit(title,fields,row,onSave){
  const holder=$id("fields");holder.replaceChildren();$id("editTitle").textContent=title;$id("editError").textContent="";
  for(const field of fields){
    const label=node("label",field.label);let control;
    if(field.source){
      control=node("select");control.multiple=!!field.multiple;
      if(!field.multiple)control.append(new Option("Seleccione…",""));
      for(const opt of await api(field.source)){
        const option=new Option(opt.nombre,String(opt.id));
        option.selected=field.multiple?(row.permisos||[]).some(x=>x.id===opt.id):row[field.key]===opt.id;
        control.append(option);
      }
    } else {
      control=node("input");control.type=field.type;
      if(field.type==="checkbox")control.checked=row[field.key]??true;
      else control.value=row[field.key]??"";
      if(field.min!==undefined)control.min=field.min;
      if(field.key==="cantidad")control.max=1000000;
      if(field.max)control.maxLength=field.max;
      if(field.minLength)control.minLength=field.minLength;
      if(field.pattern)control.pattern=field.pattern;
      if(field.type==="password")control.autocomplete="new-password";
    }
    control.setAttribute("aria-label",field.label);control.name=field.key;control.required=!field.optional&&!field.multiple&&field.type!=="checkbox";
    label.append(control);holder.append(label);
  }
  saveAction=async()=>{
    const data={};for(const f of fields){const c=$id("editForm").elements.namedItem(f.key);
      if(f.multiple)data[f.key]=Array.from(c.selectedOptions,x=>Number(x.value));
      else if(f.type==="checkbox")data[f.key]=c.checked;
      else if(f.source||f.type==="number")data[f.key]=Number(c.value);
      else data[f.key]=f.type==="password"?c.value:c.value.trim();
    }
    await onSave(data);
  };$id("editor").showModal();
}
$id("editForm").onsubmit=async e=>{
  e.preventDefault();$id("save").disabled=true;
  try{await saveAction();$id("editor").close();}catch(err){$id("editError").textContent=err.message;}finally{$id("save").disabled=false;}
};
$id("cancel").onclick=()=>$id("editor").close();
$id("login").onsubmit=async e=>{
  e.preventDefault();const form=e.target,button=form.querySelector("button");button.disabled=true;$id("loginError").textContent="";
  try{
    session=await send(apiBase+"auth/login","POST",Object.fromEntries(new FormData(form)));
    profile=await api("sesion");form.reset();$id("identity").textContent=profile.correo;
    const visible=views.filter(v=>allowed(v[2]));const nav=$id("nav");nav.replaceChildren();
    for(const v of visible){const item=action(v[1],()=>show(v[0]));item.dataset.view=v[0];nav.append(item);}
    $id("access").hidden=true;$id("workspace").hidden=false;
    if(visible.length)await show(visible[0][0]);else {$id("title").textContent="Sin módulos asignados";$id("intro").textContent="Consulta a tu administrador.";}
  }catch(err){reset();$id("loginError").textContent=err.responseJSON?.mensaje||err.message||"Revisa tu correo y contraseña.";}
  finally{button.disabled=false;}
};
$id("logout").onclick=async()=>{try{await api("auth/logout","POST",{refreshToken:session.refreshToken});}finally{reset();}};

