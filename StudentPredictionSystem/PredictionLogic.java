public class PredictionLogic {

    public PredictionResult calculatePerformance(Student data) {
        double score = 0.0;

        // --- Academic Metrics (Max 50 points) ---
        // Attendance: 20 points
        score += (data.getAttendance() / 100.0) * 20;

        // Study Hours: 15 points (Assuming optimal is roughly 4-6 hours)
        double hours = data.getStudyHours();
        double hoursScore = (hours >= 4 && hours <= 6) ? 15 : (hours > 6 ? 13 : (hours / 4.0) * 15);
        score += Math.min(hoursScore, 15);

        // Past Performance: 15 points
        score += getCategoricalScore(data.getPastPerformance(), "Excellent", 15, "Good", 10, "Average", 5, "Poor", 0);

        // --- Study Habits (Max 23 points) ---
        // Environment: 8 points
        score += getCategoricalScore(data.getStudyEnvironment(), "Quiet", 8, "Moderate Noise", 4, "Noisy", 0, "", 0);

        // Participation: 10 points
        score += getCategoricalScore(data.getClassParticipation(), "High", 10, "Medium", 6, "Low", 2, "", 0);

        // Tech Usage for Study: 5 points
        score += getCategoricalScore(data.getTechUsage(), "2-4 hours", 5, ">4 hours", 3, "<2 hours", 2, "", 0);

        // --- Lifestyle Factors (Base 27 points) ---
        // Base 100 - (50+23) = 27 points to distribute
        // Positive Habits: 17 points
        // Sleep Hours: 7 points (Optimal 7-9 hours)
        double sleep = data.getSleepHours();
        double sleepScore = (sleep >= 7 && sleep <= 9) ? 7 : (sleep >= 5 && sleep < 7 ? 4 : 0);
        score += sleepScore;

        // Physical Activity: 5 points
        score += getCategoricalScore(data.getPhysicalActivity(), "Moderate", 5, "High", 4, "Light", 2, "None", 0);

        // Nutrition: 5 points
        score += getCategoricalScore(data.getNutritionHabits(), "Excellent", 5, "Good", 4, "Fair", 2, "Poor", 0);

        // Negative Penalties (Up to 10 points can be retained if good)
        int lifestyleBase = 10;

        // Social Media Penalty (deduct up to 8 points)
        int smDeduction = getCategoricalScore(data.getSocialMediaUsage(), ">4 hours", 8, "2-4 hours", 4, "<2 hours", 0,
                "", 0);

        // Stress Penalty (deduct up to 5 points)
        int stressDeduction = getCategoricalScore(data.getStressLevel(), "High", 5, "Medium", 2, "Low", 0, "", 0);

        int retainedLifestyle = Math.max(0, lifestyleBase - smDeduction - stressDeduction);
        score += retainedLifestyle;

        // --- Final Normalization ---
        score = Math.min(100.0, Math.max(0.0, score));

        // Determine Category & Recommendation
        String category;
        String recommendation;

        if (score >= 85) {
            category = "Excellent Performance";
            recommendation = "Outstanding work! Maintain your healthy habits and study routines to stay at the top.";
        } else if (score >= 70) {
            category = "Good Performance";
            recommendation = "You have solid potential. Consider reducing distractions or optimizing your sleep to reach Excellent.";
        } else if (score >= 50) {
            category = "Average Performance";
            recommendation = "You need better consistency. Try participating more in class and ensuring a quiet study environment.";
        } else {
            category = "Needs Improvement";
            recommendation = "Focus heavily on attendance and managing your study hours. Reduce social media usage and stress to bounce back.";
        }

        return new PredictionResult(score, category, recommendation);
    }

    // Helper method to assign exact values to dropdown selections
    private int getCategoricalScore(String value, String opt1, int score1, String opt2, int score2,
            String opt3, int score3, String opt4, int score4) {
        if (value != null) {
            if (value.equals(opt1))
                return score1;
            if (value.equals(opt2))
                return score2;
            if (value.equals(opt3))
                return score3;
            if (value.equals(opt4))
                return score4;
        }
        return 0;
    }
}
