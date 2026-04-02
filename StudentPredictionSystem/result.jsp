<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Analysis Complete</title>
    <link rel="icon" type="image/svg+xml" href="favicon.svg">
    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
</head>
<body class="ag-theme">

    <!-- Minimal Navigation Bar -->
    <nav class="apple-nav">
        <div class="nav-content">
            <a href="http://localhost:5173/" class="logo" style="display: flex; align-items: center; text-decoration: none;">
                <div style="background-color: #7c3aed; padding: 6px; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center; margin-right: 8px;">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M9 13a4.5 4.5 0 0 0 3-4"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M12 13h4"/><path d="M12 18h6a2 2 0 0 1 2 2v1"/><path d="M12 8h8"/><path d="M16 8V5a2 2 0 0 1 2-2"/><circle cx="16" cy="13" r=".5"/><circle cx="18" cy="3" r=".5"/><circle cx="20" cy="21" r=".5"/><circle cx="20" cy="8" r=".5"/></svg>
                </div>
                Predu
            </a>
            <div class="nav-links">
                <a href="index.html">Performance</a>
                <a href="#" class="active">Analytics Result</a>
            </div>
        </div>
    </nav>

    <div class="app-container result-view">
        
        <% 
            String prediction = (String) request.getAttribute("prediction"); 
            String colorClass = "cat-poor";
            if (prediction != null) {
                if (prediction.contains("Excellent")) colorClass = "cat-excellent";
                else if (prediction.contains("Good")) colorClass = "cat-good";
                else if (prediction.contains("Average")) colorClass = "cat-average";
            }
        %>
            
        <div class="result-card <%= colorClass %> animate-fade-in-up">
            <h1>Analysis Complete</h1>
            <p class="eval-text">Evaluating profile: <strong><%= request.getAttribute("studentName") %></strong></p>
            
            <div class="score-display">
                <div class="score-number inline-block"><%= request.getAttribute("score") != null ? String.format("%.0f", request.getAttribute("score")) : "0" %></div>
                <div class="score-label inline-block">out of 100</div>
            </div>

            <div class="category-pill">
                <%= prediction != null ? prediction : "Unknown" %>
            </div>

            <div class="recommendation-box">
                <strong>AI Recommendation</strong>
                <%= request.getAttribute("recommendation") != null ? request.getAttribute("recommendation") : "No recommendation available." %>
            </div>
            
            <a href="index.html" class="back-link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 8px;"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                Analyze Another Profile
            </a>
        </div>

    </div>
</body>
</html>
