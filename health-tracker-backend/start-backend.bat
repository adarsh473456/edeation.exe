@echo off
set "JAVA_HOME=C:\Program Files\Java\jdk-22"
set "PATH=%JAVA_HOME%\bin;%PATH%"
cd /d "e:\DSATM\body\health-tracker-backend"
call mvnw.cmd spring-boot:run
