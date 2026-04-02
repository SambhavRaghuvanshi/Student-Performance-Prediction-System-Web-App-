# Student Performance Prediction System (Web App)

## Directory Preparation for Tomcat
Apache Tomcat requires a specific folder structure for Java Web Applications. Since the source files are gathered in this root directory (`StudentPredictionSystem`), you need to arrange the files properly before deploying:

1. Create a `WEB-INF` folder inside this directory: `StudentPredictionSystem/WEB-INF/`
2. Move `web.xml` into the `WEB-INF` folder.
3. Create a `classes` folder inside `WEB-INF`: `StudentPredictionSystem/WEB-INF/classes/`
4. Compile your `.java` files: `Student.java`, `PredictionLogic.java`, and `PredictionServlet.java`.
   - *Note: To compile `PredictionServlet.java`, you need Tomcat's `servlet-api.jar` in your classpath.*
   - Example compilation command:
     ```bash
     javac -cp "C:\path\to\tomcat\lib\servlet-api.jar;." *.java -d WEB-INF/classes/
     ```
5. Move the compiled `.class` files into the `WEB-INF/classes/` directory (if not already placed there by `-d`).
6. Copy the entire `StudentPredictionSystem` folder into your Tomcat's `webapps` directory.
7. Start your Tomcat server and navigate to `http://localhost:8080/StudentPredictionSystem/`.

## Features Created
- **index.html**: A stunning, glassmorphism-themed frontend form.
- **style.css**: Modern aesthetics built with pure CSS. Includes input validation animations.
- **result.jsp**: Dynamic JSP page displaying individual statistics and final Grade (Excellent / Good / Average / Poor) based on rule logic.
- **Student.java**: Model keeping student properties.
- **PredictionLogic.java**: Separate prediction algorithm.
- **PredictionServlet.java**: Controller acting as a bridge between the HTML form and the Result JSP.
- **web.xml**: Configures `/predict` endpoint.
