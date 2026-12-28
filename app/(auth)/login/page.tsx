"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useActionState, useEffect, useState } from "react";

import { AuthForm } from "@/components/auth-form";
import { SocialLoginButtons } from "@/components/social-login-buttons";
import { SsoLoginButton } from "@/components/sso-login-button";
import { SubmitButton } from "@/components/submit-button";
import { toast } from "@/components/toast";
import { SOCIAL_LOGIN_ENABLED } from "@/lib/flags";
import { type LoginActionState, login } from "../actions";

export default function Page() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [isSuccessful, setIsSuccessful] = useState(false);

  const [state, formAction] = useActionState<LoginActionState, FormData>(
    login,
    {
      status: "idle",
    }
  );

  const { update: updateSession } = useSession();

  useEffect(() => {
    if (state.status === "failed") {
      toast({
        type: "error",
        description: "Invalid credentials!",
      });
    } else if (state.status === "oauth_account") {
      toast({
        type: "error",
        description: SOCIAL_LOGIN_ENABLED
          ? "This account uses Google or GitHub sign-in. Please use the buttons below."
          : "This account was created with Google or GitHub. Use Forgot password to set a password.",
      });
    } else if (state.status === "invalid_data") {
      toast({
        type: "error",
        description: "Failed validating your submission!",
      });
    } else if (state.status === "success") {
      setIsSuccessful(true);
      updateSession();
      router.refresh();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.status, router, updateSession]);

  const handleSubmit = (formData: FormData) => {
    setEmail(formData.get("email") as string);
    formAction(formData);
  };

  return (
    <div className="flex h-dvh w-screen items-start justify-center bg-background pt-12 md:items-center md:pt-0">
      <div className="flex w-full max-w-md flex-col gap-12 overflow-hidden rounded-2xl">
        <div className="flex flex-col items-center justify-center gap-2 px-4 text-center sm:px-16">
          <h3 className="font-semibold text-xl dark:text-zinc-50">Sign In</h3>
          <p className="text-gray-500 text-sm dark:text-zinc-400">
            Use your email and password to sign in
          </p>
        </div>
        <AuthForm action={handleSubmit} defaultEmail={email}>
          <SubmitButton isSuccessful={isSuccessful}>Sign in</SubmitButton>
          <p className="mt-2 text-center text-gray-600 text-sm dark:text-zinc-400">
            <Link
              className="font-semibold text-gray-800 hover:underline dark:text-zinc-200"
              href="/forgot-password"
            >
              Forgot password?
            </Link>
          </p>
          <p className="mt-2 text-center text-gray-600 text-sm dark:text-zinc-400">
            {"Don't have an account? "}
            <Link
              className="font-semibold text-gray-800 hover:underline dark:text-zinc-200"
              href="/register"
            >
              Sign up
            </Link>
            {" for free."}
          </p>
        </AuthForm>
        <SocialLoginButtons />
        {SOCIAL_LOGIN_ENABLED && (
          <div className="px-4 pb-4 sm:px-16">
            <SsoLoginButton />
          </div>
        )}
      </div>
    </div>
  );
}
