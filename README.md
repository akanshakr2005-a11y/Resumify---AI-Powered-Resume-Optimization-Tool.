# 📄 Resumify: AI-Powered Resume Builder & Analyzer

Resumify is a comprehensive full-stack platform designed to help users craft professional resumes and analyze their effectiveness using Artificial Intelligence. 

Unlike standard resume generators, Resumify offers a dual-action approach: a dynamic, interactive **Resume Builder** featuring seamless animations, and an intelligent **Resume Analyzer** that parses PDF data to provide actionable, AI-driven feedback for job seekers.

## ✨ Key Features

- **Dynamic Resume Builder:** Create beautiful, professional resumes with real-time preview and smooth UI animations.
- **Smart AI Analysis:** Upload an existing PDF resume to get instant, AI-generated insights, scoring, and improvement suggestions.
- **Secure Authentication:** Robust user login and registration system protecting personal data.
- **Cloud Image Delivery:** Optimized profile image uploading, storage, and background removal.
- **Responsive Design:** A flawless user interface that looks great on both desktop and mobile devices.

## 💻 Tech Stack

### Frontend
- **Framework:** React.js (Vite)
- **State Management:** Redux Toolkit
- **Styling:** Tailwind CSS
- **Animations:** GSAP (GreenSock Animation Platform)
- **Routing & HTTP:** React Router DOM, Axios
- **Utilities:** Lucide React (Icons), React Hot Toast (Notifications), `react-pdftotext` (PDF Parsing)

### Backend
- **Environment:** Node.js & Express.js
- **Database:** MongoDB with Mongoose ORM
- **Authentication:** JSON Web Tokens (JWT) & bcryptjs
- **File Handling:** Multer
- **AI & Media:** OpenAI API Node SDK (GPT model completions), ImageKit SDK (Image optimization)

## 🚀 Running the Project Locally

To run Resumify on your local machine, follow these steps:

### 1. Clone the repository
\`\`\`bash
git clone https://github.com/YOUR-USERNAME/resumify.git
cd resumify
\`\`\`

### 2. Install Dependencies
You will need to install the dependencies for both the client and the server.
\`\`\`bash
# Install frontend dependencies
cd client
npm install

# Install backend dependencies
cd ../server
npm install
\`\`\`

### 3. Environment Variables
Create a `.env` file in the root of your `server` directory and add your secret keys. **(Never commit this file to GitHub!)**
\`\`\`text
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
OPENAI_API_KEY=your_openai_api_key
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url
\`\`\`

### 4. Start the Application
\`\`\`bash
# Run the backend server (from the server folder)
npm start

# Run the frontend development server (from the client folder)
npm run dev
\`\`\`