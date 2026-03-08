import NewInterviewForm from "@/components/NewInterviewForm";
import { getCurrentUser } from "@/lib/actions/auth.action";
import { redirect } from "next/navigation";

const CreateInterviewPage = async () => {
  const user = await getCurrentUser();

  if (!user?.id) {
    redirect("/sign-in");
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Create New Interview</h1>
          <p className="text-gray-600">
            Fill in the details below to generate a customized interview based
            on your preferences and experience level.
          </p>
        </div>

        <NewInterviewForm userId={user.id} />
      </div>
    </div>
  );
};

export default CreateInterviewPage;
