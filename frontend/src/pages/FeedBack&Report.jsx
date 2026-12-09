import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import Input from "../components/Input.jsx";
import { submitFeedback } from "../store/feedbackSlice.js";

// Understand This page after making a backend. 
const feedbackTypes = [
  {
    value: "bug",
    title: "Report a bug",
    description: "Tell us about something that isn't working correctly.",
    icon: "!",
  },
  {
    value: "feature",
    title: "Suggest a feature",
    description: "Share an idea or improvement for Job Tracker.",
    icon: "+",
  },
  {
    value: "general",
    title: "General feedback",
    description: "Let us know about your experience using Job Tracker.",
    icon: "✦",
  },
];

const bugQuestions = [
  { name: "trying", label: "What were you trying to do ?" },
  { name: "happened", label: "What happened ?" },
  { name: "expected", label: "What did you expect to happen ?" },
];

function FeedbackAndReport() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: { feedbackType: "bug" },
    shouldUnregister: true,
  });
  const feedbackType = watch("feedbackType");

  function onSubmit(data) {
    dispatch(submitFeedback(data));
    setIsSubmitted(true);
  }

  function handleReset() {
    reset({ feedbackType: "bug" });
    setIsSubmitted(false);
  }

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-4xl">
        <header className="mb-10 text-center">
          <span className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
            Your voice matters
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Feedback &amp; Reporting
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-slate-600">
            Help us make your job search experience better. Choose a topic and
            tell us what’s on your mind.
          </p>
        </header>

        {isSubmitted ? (
          <div
            className="rounded-2xl border border-emerald-200 bg-white px-6 py-12 text-center shadow-sm sm:px-12"
            role="status"
            aria-live="polite"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-700">
              ✓
            </div>
            <h2 className="mt-5 text-2xl font-semibold text-slate-900">
              Feedback submitted successfully!
            </h2>
            <p className="mt-2 text-slate-600">
              Thank you for helping us improve Job Tracker.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-7 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Send more feedback
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
          >
            <fieldset>
              <legend className="text-lg font-semibold text-slate-900">
                What would you like to share?
              </legend>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {feedbackTypes.map((type) => {
                  const isSelected = feedbackType === type.value;

                  return (
                    <label
                      key={type.value}
                      className={`flex cursor-pointer gap-3 rounded-xl border p-4 transition focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2 ${
                        isSelected
                          ? "border-blue-500 bg-blue-50 ring-1 ring-blue-500"
                          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      <input
                        type="radio"
                        value={type.value}
                        {...register("feedbackType")}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-bold ${
                          isSelected
                            ? "bg-blue-600 text-white"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {type.icon}
                      </span>
                      <span>
                        <span className="block font-semibold text-slate-900">
                          {type.title}
                        </span>
                        <span className="mt-1 block text-sm leading-5 text-slate-600">
                          {type.description}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-8 space-y-5">
              {feedbackType === "bug" ? (
                bugQuestions.map((question) => (
                  <div key={question.name}>
                    <Input
                      label={question.label}
                      multiline
                      rows={3}
                      className="border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      placeholder="Include any details that might help us understand the issue."
                      aria-invalid={Boolean(errors[question.name])}
                      {...register(question.name, {
                        required: "This field is required",
                      })}
                    />
                    {errors[question.name] && (
                      <p className="mt-1 text-sm text-red-600" role="alert">
                        {errors[question.name].message}
                      </p>
                    )}
                  </div>
                ))
              ) : (
                <div>
                  <Input
                    label={feedbackType === "feature"
                      ? "What feature or improvement would you like to see?"
                      : "Tell us about your experience"}
                    multiline
                    rows={6}
                    className="border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    placeholder="Share as much detail as you'd like."
                    aria-invalid={Boolean(errors.details)}
                    {...register("details", {
                      required: "Please enter your feedback",
                    })}
                  />
                  {errors.details && (
                    <p className="mt-1 text-sm text-red-600" role="alert">
                      {errors.details.message}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="mt-7 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-500">
                Please don’t include passwords or other sensitive information.
              </p>
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Submit feedback
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

export default FeedbackAndReport;