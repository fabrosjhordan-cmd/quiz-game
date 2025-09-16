import type { Question } from "../type/quiz";

export const QUESTIONS: Question[] = [
    {
        question: "Which of the following is NOT a programming language?",
        options: ["Python", "Java", "HTML", "C++"],
        correct: 2
    },
    {
        question: "In JavaScript, which symbol is used for single-line comments?",
        options: ["<!-- -->", "//", "#", "/* */"],
        correct: 1
    },
    {
        question: "What does CSS stand for?",
        options: ["Creative Style System", "Cascading Style Sheets", "Computer Style Syntax", "Central Style Setup"],
        correct: 1
    },
    {
        question: "Which keyword is used to declare a constant in JavaScript?",
        options: ["const", "var", "static", "let"],
        correct: 0
    },
    {
        question: "In Python, what is the output of len('Hello')?",
        options: ["4", "5", "6", "Error"],
        correct: 1
    },
    {
        question: "Which of the following is a backend framework?",
        options: ["React", "Django", "Bootstrap", "Tailwind CSS"],
        correct: 1
    },
    {
        question: "What is the default port number for HTTP?",
        options: ["22", "25", "80", "443"],
        correct: 2
    },
    {
        question: "In SQL, which command is used to remove a table completely?",
        options: ["DELETE", "DROP", "REMOVE", "ERASE"],
        correct: 1
    },
    {
        question: "Which operator is used for equality check in JavaScript (strict comparison)?",
        options: ["==", "=", "===", "!="],
        correct: 2
    },
    {
        question: "In Git, which command is used to upload local changes to a remote repository?",
        options: ["git clone", "git pull", "git push", "git commit"],
        correct: 2
    },
    
    
    ]