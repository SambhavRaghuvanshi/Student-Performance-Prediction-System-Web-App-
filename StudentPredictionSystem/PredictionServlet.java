import java.io.IOException;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class PredictionServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        try {
            // Get string parameters
            String name = request.getParameter("studentName");
            String pastPerformance = request.getParameter("pastPerformance");
            String extracurricular = request.getParameter("extracurricular");
            String studyEnvironment = request.getParameter("studyEnvironment");
            String preferredMethod = request.getParameter("preferredMethod");
            String classParticipation = request.getParameter("classParticipation");
            String groupStudyFrequency = request.getParameter("groupStudyFrequency");
            String techUsage = request.getParameter("techUsage");
            String socialMediaUsage = request.getParameter("socialMediaUsage");
            String stressLevel = request.getParameter("stressLevel");
            String physicalActivity = request.getParameter("physicalActivity");
            String nutritionHabits = request.getParameter("nutritionHabits");

            // Get numeric parameters
            double attendance = Double.parseDouble(request.getParameter("attendance"));
            double studyHours = Double.parseDouble(request.getParameter("studyHours"));
            double sleepHours = Double.parseDouble(request.getParameter("sleepHours"));

            // Create Student object
            Student student = new Student(name, studyHours, attendance, pastPerformance, extracurricular,
                    sleepHours, studyEnvironment, preferredMethod, classParticipation, groupStudyFrequency,
                    techUsage, socialMediaUsage, stressLevel, physicalActivity, nutritionHabits);

            // Process with PredictionLogic
            PredictionLogic logic = new PredictionLogic();
            PredictionResult result = logic.calculatePerformance(student);

            // Set attributes for the JSP page
            request.setAttribute("studentName", name);
            request.setAttribute("score", result.getScore());
            request.setAttribute("prediction", result.getCategory());
            request.setAttribute("recommendation", result.getRecommendation());

            // Forward to result.jsp
            request.getRequestDispatcher("result.jsp").forward(request, response);

        } catch (Exception e) {
            response.getWriter().println("Error processing data: " + e.getMessage());
        }
    }
}
