import FormSteps from "@/components/FormSteps/FormSteps";

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen  bg-gray-700">
      <div className="shadow-[var(--shadow-primary)] rounded-lg p-8 w-1/2 mx-auto bg-gray-100">
        <div className="mb-5">
          <h2 className="text-3xl font-semibold text-center font-sans  ">
            Multi-Step Form
          </h2>
          <p className="text-center text-base italic "> to onboard a new employee</p>
        </div>
        <FormSteps />
      </div>
    </div>
  );
}
