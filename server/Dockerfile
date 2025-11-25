
FROM eclipse-temurin:17-jdk-alpine

# Create app directory
WORKDIR /app

# Copy JAR (update with your filename)
COPY target/*.jar app.jar

# Expose port
EXPOSE 8080

# JVM optimizations for Render 512 MB
ENV JAVA_OPTS="-Xms128m -Xmx256m -XX:+UseSerialGC"

# Run application
ENTRYPOINT ["sh", "-c", "java $JAVA_OPTS -jar app.jar"]
