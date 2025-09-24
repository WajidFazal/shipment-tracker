/* General Styles */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
body {
    font-family: Arial, sans-serif;
    background-color: #f4f4f4;
    color: #333;
}

/* Container */
.container {
    width: 90%;
    max-width: 1100px;
    margin: 0 auto;
}

/* Header */
header {
    background-color: #007bff;
    color: white;
    padding: 15px 0;
}
header h1 {
    margin: 0;
    text-align: center;
}
header nav {
    text-align: center;
    margin-top: 10px;
}
header nav a {
    color: white;
    margin: 0 15px;
    text-decoration: none;
    font-weight: bold;
}
header nav a:hover {
    text-decoration: underline;
}

/* Hero Section */
.hero {
    text-align: center;
    padding: 60px 20px;
    background: linear-gradient(to right, #007bff, #00c6ff);
    color: white;
}
.hero h2 {
    font-size: 2rem;
    margin-bottom: 15px;
}
.hero p {
    margin-bottom: 20px;
}
.btn {
    display: inline-block;
    padding: 12px 25px;
    background-color: #fff;
    color: #007bff;
    text-decoration: none;
    font-weight: bold;
    border-radius: 6px;
}
.btn:hover {
    background-color: #e0e0e0;
}

/* Features */
.features {
    display: flex;
    justify-content: space-around;
    padding: 50px 20px;
    text-align: center;
}
.feature {
    width: 30%;
    background-color: #fff;
    padding: 20px;
    border-radius: 10px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}
.feature h3 {
    margin-bottom: 10px;
}

/* Tracker Page */
.tracker-page {
    padding: 50px 20px;
    text-align: center;
}
.tracker-container {
    max-width: 450px;
    margin: 20px auto;
    background-color: #fff;
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.1);
}
input[type="text"] {
    width: 100%;
    padding: 12px;
    margin-bottom: 15px;
    border-radius: 6px;
    border: 1px solid #ccc;
    font-size: 16px;
}
button {
    width: 100%;
    padding: 12px;
    background-color: #007bff;
    color: #fff;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 16px;
}
button:hover {
    background-color: #0056b3;
}
.tracking-details {
    margin-top: 20px;
    padding: 20px;
    background-color: #f8f9fa;
    border-left: 5px solid #007bff;
    border-radius: 6px;
    display: none;
}
.tracking-details p {
    margin: 8px 0;
    font-size: 16px;
}

/* About Page */
.about-page {
    padding: 50px 20px;
    text-align: center;
}

/* Footer */
footer {
    text-align: center;
    padding: 20px;
    background-color: #007bff;
    color: white;
    margin-top: 40px;
}
