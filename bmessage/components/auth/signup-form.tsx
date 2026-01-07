"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export const signUpSchema = z.object({
    username: z.string().max(20, "Username tối đa 20 ký tự").min(3, "Username tối thiểu 3 ký tự"),
    email: z.email("Email không hợp lệ"),
    password: z.string().min(8, "Mật khẩu tối thiểu 8 ký tự"),
});

type signUpFormType = z.infer<typeof signUpSchema>;

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

export function SignUpForm({ className, ...props }: React.ComponentProps<"div">) {
    const router = useRouter();
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<signUpFormType>({ resolver: zodResolver(signUpSchema) });

    const onSignUp = async (data: signUpFormType) => {
        try {
            const res = await fetch(`${baseUrl}/auth/signup`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username: data.username,
                    email: data.email,
                    password: data.password,
                }),
            });

            if (res.ok) {
                toast.success("Dang ky thanh cong");
                router.push("/login");
                router.refresh();
            }
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Da xay ra loi, hay thu lai");
        }
    };

    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card className="border-border overflow-hidden p-0">
                <CardContent className="grid p-0 md:grid-cols-2">
                    <form className="p-6 md:p-8" onSubmit={handleSubmit(onSignUp)}>
                        <div className="flex flex-col gap-6">
                            <div className="flex flex-col items-center gap-2 text-center">
                                <h1 className="text-2xl font-bold">Join with us</h1>
                                <p className="text-muted-foreground text-balance">Create your Acme Inc account</p>
                            </div>

                            {/* username */}

                            <div className="flex flex-col gap-2">
                                <label htmlFor="username" className="block text-sm">
                                    Username
                                </label>
                                <Input type="text" id="username" placeholder="Username" {...register("username")} />

                                {errors?.username && <p className="text-destructive text-sm">{errors.username?.message}</p>}
                            </div>

                            {/* email */}

                            <div className="flex flex-col gap-2">
                                <label htmlFor="email" className="block text-sm">
                                    Email
                                </label>
                                <Input type="text" id="email" placeholder="123@example.com" {...register("email")} />
                                {errors?.email && <p className="text-destructive text-sm">{errors.email?.message}</p>}
                            </div>

                            {/* password */}

                            <div className="flex flex-col gap-2">
                                <label htmlFor="password" className="block text-sm">
                                    Password
                                </label>
                                <Input type="password" id="password" placeholder="Password" {...register("password")} />
                                {errors?.password && <p className="text-destructive text-sm">{errors.password?.message}</p>}
                            </div>

                            {/* submit form */}

                            <div className="block w-full">
                                <Button type="submit" className="w-full" disabled={isSubmitting}>
                                    Sign Up
                                </Button>
                            </div>

                            {/* login navigate */}

                            <div className="text-center">
                                Have an account?{" "}
                                <Link href="/login" className="hover:underline">
                                    Sign in
                                </Link>
                            </div>
                        </div>
                    </form>
                    <div className="bg-muted relative hidden md:block">
                        <img src="/placeholderLogin.svg" alt="Image" className="absolute top-1/2 -translate-y-1/2 scale-[80%] object-cover" />
                    </div>
                </CardContent>
            </Card>
            <div className="px-6 text-center">
                By clicking continue, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
            </div>
        </div>
    );
}
