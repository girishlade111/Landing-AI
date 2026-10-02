# LandingAI: Your AI-Powered Marketing Co-Pilot

Welcome to **LandingAI**, a powerful web application designed to help you create high-converting landing pages with ease. By leveraging a suite of advanced AI-powered tools, LandingAI empowers you to optimize your marketing copy, analyze its effectiveness, and make data-driven decisions to boost your conversion rates.

Stop guessing, and start converting.

## ✨ Features

-   **Headline Optimizer**: Generate dozens of compelling headline variations from a single product description to capture your audience's attention.
-   **Ad Copy Generator**: Instantly create diverse and persuasive ad copy tailored to your target audience, brand voice, and unique value proposition.
-   **Persuasiveness Score**: Evaluate your landing page's content against proven marketing best practices and receive an actionable score with concrete recommendations for improvement.
-   **Modern, Responsive Interface**: A clean, intuitive, and professional user interface built for a seamless experience on any device.

## 🛠️ Built With

LandingAI is built with a modern, robust, and scalable technology stack:

-   [Next.js](https://nextjs.org/) - A leading React framework for building server-rendered applications.
-   [React](https://react.dev/) - A JavaScript library for building user interfaces.
-   [TypeScript](https://www.typescriptlang.org/) - A statically typed superset of JavaScript that enhances code quality.
-   [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework for rapid UI development.
-   [ShadCN UI](https://ui.shadcn.com/) - A beautifully designed and accessible component library.
-   [Genkit](https://firebase.google.com/docs/genkit) - A powerful framework for building production-ready AI-powered features.

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

Ensure you have Node.js and npm (or yarn/pnpm) installed on your machine.

### Installation & Running the App

1.  **Clone the repository**
    ```sh
    git clone https://github.com/girishlade111/Landing-AI.git
    ```
2.  **Install NPM packages**
    ```sh
    npm install
    ```
3.  **Run the development server**
    ```sh
    npm run dev
    ```

The application will be available at `http://localhost:9002`.

To start the Genkit development server for the AI flows, run:
```sh
npm run genkit:dev
```

## 🔑 Environment Variables

The AI features are powered by Google AI (Gemini). Set your API key before running:

```sh
GOOGLE_GENAI_API_KEY=your_google_ai_api_key
```

Without this key the app builds and the landing-page UI loads, but the AI generators (headline optimizer, ad copy generator, persuasiveness score) will not work.

## 📦 Deployment

This app requires server-side rendering/API handling (Next.js server components + Genkit AI flows). Static export is not supported — deploy to a platform with Next.js SSR support (e.g. Netlify, Vercel, Firebase App Hosting) with `GOOGLE_GENAI_API_KEY` set.

## 👤 Author

Built by Girish Lade — [ladestack.in](https://ladestack.in)