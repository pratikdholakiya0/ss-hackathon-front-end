import { useState, useEffect } from "react";
import { useAuth } from "../store/auth";
import { toast } from "react-toastify";
import "./css/InterviewPrepForm.css";

export function Mock() {
    const { URL, tokenBearer } = useAuth();
    const [questions, setQuestions] = useState([]);
    const [answers, setAnswers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);


    // Fetch questions from backend
    const getQuestions = async () => {
        setIsLoading(true);
        try {
            const response = await fetch(`${URL}/api/gemini/starterQuestion`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': tokenBearer
                },
                body: JSON.stringify({
                    // Mock user insights data - replace with actual form data if available
                    role: "Software Developer",
                    experience: "1-3 years",
                    skills: "JavaScript, React",
                    interviewType: ["Technical"],
                    industry: "Tech",
                    jobDescription: ""
                })
            });

            if (!response.ok) {
                throw new Error(`Failed to fetch questions: ${response.status}`);
            }

            const data = await response.json();
            setQuestions(data);
            // Initialize answers array with empty strings matching questions length
            setAnswers(new Array(data.length).fill(""));
        } catch (error) {
            toast.error(error.message);
            console.error("Error fetching questions:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        getQuestions();
    }, []);

    const handleAnswerChange = (index, value) => {
        const newAnswers = [...answers];
        newAnswers[index] = value;
        setAnswers(newAnswers);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
    

        try {
            // Filter out empty answers if needed (or keep them if you want to save empty answers)
            const answersToSubmit = answers.map(answer => answer || "");

            const response = await fetch(`${URL}/public/answer/save`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': tokenBearer
                },
                body: JSON.stringify(answersToSubmit) // Send array of answers directly
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `Failed to save answers: ${response.status}`);
            }

            toast.success("Answers saved successfully!");

            saveResponse(response)
            // Optionally navigate to another page or show results
        } catch (error) {
            toast.error(error.message);
            console.error("Error saving answers:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoading) {
        return <div className="loading">Loading questions...</div>;
    }

    return (
        <section className="mock">
            <form className="mock-container" onSubmit={handleSubmit}>
                <h2>Mock Interview Questions</h2>
                
                {questions.map((question, index) => (
                    <div key={index} className="question-group">
                        <label className="question-label">
                            {index + 1}. {question}
                        </label>
                        <textarea
                            className="answer-input"
                            value={answers[index] || ""}
                            onChange={(e) => handleAnswerChange(index, e.target.value)}
                            placeholder="Type your answer here..."
                            rows={4}
                        />
                    </div>
                ))}

                <button 
                    type="submit" 
                    className="submit-btn"
                    disabled={isSubmitting || answers.every(a => !a.trim())}
                >
                    {isSubmitting ? 'Saving...' : 'Submit Answers'}
                </button>
            </form>
        </section>
    );
}