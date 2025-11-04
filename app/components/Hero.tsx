import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-linear-to-tr from-red-100 to-red-300 py-10 flex flex-col lg:flex-row items-center">
      <div className="flex-1 mx-8 mb-6 lg:mb-0">
        <h1 className="text-4xl font-extrabold text-red-700 mb-3">
          Rising Heart Attacks Among Youth
        </h1>
        <p className="text-lg text-gray-700 mb-6">
          Early evaluation and awareness save lives. Take the test, learn, and
          spread awareness to protect your heart!
        </p>
        <ul className="text-gray-800 mb-4">
          <li>❤️ Over 15% youth affected globally</li>
          <li>🩺 Most cases due to lifestyle choices</li>
          <li>💪 Prevention is possible!</li>
        </ul>
      </div>
      <Image
        width={30}
        height={30}
        src="/hero.svg"
        alt="Healthy Heart"
        className="w-80 rounded-xl shadow-xl"
      />
    </section>
  );
}
