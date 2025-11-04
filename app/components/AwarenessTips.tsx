export default function AwarenessTips() {
  return (
    <section className="max-w-[50%] mx-auto px-2 py-3 bg-white rounded shadow">
      <h2 className="text-xl text-red-600 font-bold mb-3">
        Heart Health Awareness & Tips
      </h2>
      <ul className="list-disc ml-6 mb-3">
        <li>Early symptoms: chest discomfort, shortness of breath, fatigue.</li>
        <li>
          Preventive measures: regular exercise, balanced diet, stress
          management.
        </li>
        <li>Mental well-being: meditation, yoga, taking breaks.</li>
        <li>Diet recommendations: eat fruit, avoid excess sugar/oil.</li>
      </ul>
      <span className="font-bold">Recommended Video:</span>
      <div className="mt-4 flex justify-center">
        <div className="mt-1 aspect-video w-full max-w-[70%]">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/XC9IfkNxo4c?si=Ft1a676RN7ISO22o"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="w-full rounded"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
