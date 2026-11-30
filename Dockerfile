FROM eclipse-temurin:21-jdk-jammy AS build
WORKDIR /src
COPY mvnw pom.xml ./
COPY .mvn .mvn
COPY src src
RUN chmod +x mvnw && ./mvnw -B -ntp -DskipTests package
FROM eclipse-temurin:21-jre-jammy
RUN useradd --system --uid 10001 intranet
WORKDIR /app
COPY --from=build /src/target/intranet-distribucion-1.0.0.war app.war
USER 10001
EXPOSE 8080
ENTRYPOINT ["java","-jar","/app/app.war"]
