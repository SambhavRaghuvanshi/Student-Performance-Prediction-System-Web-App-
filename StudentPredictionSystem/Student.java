public class Student {
    // Academic Metrics
    private double studyHours;
    private double attendance;
    private String pastPerformance;
    private String extracurricular;
    private double sleepHours;

    // Study Habits
    private String studyEnvironment;
    private String preferredMethod;
    private String classParticipation;
    private String groupStudyFrequency;
    private String techUsage;

    // Lifestyle Factors
    private String socialMediaUsage;
    private String stressLevel;
    private String physicalActivity;
    private String nutritionHabits;
    private String name;

    public Student(String name, double studyHours, double attendance, String pastPerformance, String extracurricular,
            double sleepHours, String studyEnvironment, String preferredMethod, String classParticipation,
            String groupStudyFrequency, String techUsage, String socialMediaUsage, String stressLevel,
            String physicalActivity, String nutritionHabits) {
        this.name = name;
        this.studyHours = studyHours;
        this.attendance = attendance;
        this.pastPerformance = pastPerformance;
        this.extracurricular = extracurricular;
        this.sleepHours = sleepHours;
        this.studyEnvironment = studyEnvironment;
        this.preferredMethod = preferredMethod;
        this.classParticipation = classParticipation;
        this.groupStudyFrequency = groupStudyFrequency;
        this.techUsage = techUsage;
        this.socialMediaUsage = socialMediaUsage;
        this.stressLevel = stressLevel;
        this.physicalActivity = physicalActivity;
        this.nutritionHabits = nutritionHabits;
    }

    public String getName() {
        return name;
    }

    public double getStudyHours() {
        return studyHours;
    }

    public double getAttendance() {
        return attendance;
    }

    public String getPastPerformance() {
        return pastPerformance;
    }

    public String getExtracurricular() {
        return extracurricular;
    }

    public double getSleepHours() {
        return sleepHours;
    }

    public String getStudyEnvironment() {
        return studyEnvironment;
    }

    public String getPreferredMethod() {
        return preferredMethod;
    }

    public String getClassParticipation() {
        return classParticipation;
    }

    public String getGroupStudyFrequency() {
        return groupStudyFrequency;
    }

    public String getTechUsage() {
        return techUsage;
    }

    public String getSocialMediaUsage() {
        return socialMediaUsage;
    }

    public String getStressLevel() {
        return stressLevel;
    }

    public String getPhysicalActivity() {
        return physicalActivity;
    }

    public String getNutritionHabits() {
        return nutritionHabits;
    }
}
