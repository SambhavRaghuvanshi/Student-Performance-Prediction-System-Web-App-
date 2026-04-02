public class PredictionResult {
    private double score;
    private String category;
    private String recommendation;

    public PredictionResult(double score, String category, String recommendation) {
        this.score = score;
        this.category = category;
        this.recommendation = recommendation;
    }

    public double getScore() {
        return score;
    }

    public String getCategory() {
        return category;
    }

    public String getRecommendation() {
        return recommendation;
    }
}
