export default function Home1() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <h1 className="text-4xl font-bold mb-4 text-blue-600">
                Test Nextjs
            </h1>
            <p className="text-lg mb-6 text-gray-600">
                TypeScript project with an API route.
            </p>
            <a
                href="/api/home"
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
            >
                Call API
            </a>
        </div>
    );
}
