const text = (key,label,max) => ({key,label,type:"text",max});
const num = (key,label,min=0) => ({key,label,type:"number",min});
const ref = (key,label,source) => ({key,label,type:"select",source});
const code = text("codigo","Código",30);
const name = text("nombre","Nombre",120);
export const definitions = {
  sedes:{label:"Sedes", single:"sede",fields:[code,name,text("direccion","Dirección",250)]},
  almacenes:{label:"Almacenes",single:"almacén",fields:[code,name,ref("sedeId","Sede","sedes")]},
  categorias:{label:"Categorías",single:"categoría",fields:[text("nombre","Nombre",100),{...text("descripcion","Descripción",250),optional:true}]},
  productos:{label:"Productos",single:"producto",fields:[code,name,text("unidadMedida","Unidad de medida",30),num("stockMinimo","Stock mínimo"),ref("categoriaId","Categoría","categorias")]},
  usuarios:{label:"Usuarios",single:"usuario",fields:[text("nombre","Nombre",100),text("apellido","Apellido",100),{key:"email",label:"Correo",type:"email",max:150},{key:"password",label:"Contraseña (12 a 72 caracteres)",type:"password",minLength:12,max:72},ref("rolId","Rol","roles"),{key:"esActivo",label:"Cuenta activa",type:"checkbox"}]},
  roles:{label:"Roles",single:"rol",fields:[{...text("nombre","Nombre del rol",50),pattern:"[A-Za-z_]{3,50}"},{...text("descripcion","Descripción",255),optional:true},{...ref("permisoIds","Permisos","roles/permisos"),multiple:true}]}
};
export const transacciones = {
 entradas:[ref("productoId","Producto","productos"),ref("almacenId","Almacén de destino","almacenes"),num("cantidad","Cantidad",1),text("motivo","Motivo",200)],
 traslados:[ref("productoId","Producto","productos"),ref("origenId","Almacén de origen","almacenes"),ref("destinoId","Almacén de destino","almacenes"),num("cantidad","Cantidad",1),text("motivo","Motivo",200)]
};
