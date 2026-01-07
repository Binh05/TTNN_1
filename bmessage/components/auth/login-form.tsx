"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAppDispatch } from "@/lib/hooks";
import { reset } from "@/lib/features/chat/chatSlice";

export const loginSchema = z.object({
    email: z.email("Email không hợp lệ"),
    password: z.string().min(6, "Mật khẩu tối thiểu 8 ký tự"),
});

type loginFormType = z.infer<typeof loginSchema>;

export function LoginForm({ className, ...props }: React.ComponentProps<"div">) {
    const router = useRouter();
    const dispatch = useAppDispatch();
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<loginFormType>({ resolver: zodResolver(loginSchema) });

    const onLogin = async (data: loginFormType) => {
        dispatch(reset());
        const result = await signIn("credentials", {
            email: data.email,
            password: data.password,
            redirect: false,
        });
        if (result.error) {
            toast.error("Tai khoan hoac mat khau khong dung");
        } else {
            toast.success("dang nhap thanh cong");
            router.push("/");
            router.refresh();
        }
    };

    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card className="border-border overflow-hidden p-0">
                <CardContent className="grid p-0 md:grid-cols-2">
                    <form className="p-6 md:p-8" onSubmit={handleSubmit(onLogin)}>
                        <div className="flex flex-col gap-6">
                            <div className="flex flex-col items-center gap-2 text-center">
                                <h1 className="text-2xl font-bold">Welcome back</h1>
                                <p className="text-muted-foreground text-balance">Login with your Acme Inc account</p>
                            </div>

                            {/* email */}

                            <div className="flex flex-col gap-2">
                                <label htmlFor="email" className="block text-sm">
                                    Email
                                </label>
                                <Input type="text" id="email" placeholder="123@example.com" {...register("email")} />
                                {errors.email && <p className="text-destructive text-sm">{errors.email.message}</p>}
                            </div>

                            {/* password */}

                            <div className="flex flex-col gap-2">
                                <label htmlFor="password" className="block text-sm">
                                    Password
                                </label>
                                <Input type="password" id="password" placeholder="Password" {...register("password")} />
                                {errors.password && <p className="text-destructive text-sm">{errors.password.message}</p>}
                            </div>

                            {/* submit form */}

                            <div className="block w-full">
                                <Button type="submit" className="w-full" disabled={isSubmitting}>
                                    Log in
                                </Button>
                            </div>

                            <div className="text-center">
                                Have an account?{" "}
                                <Link href="/signup" className="hover:underline">
                                    Sign up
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
