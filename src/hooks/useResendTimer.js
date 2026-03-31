import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import authService from "../services/authService";

const BACKOFF_SECONDS = [60, 120, 300];

export const useResendTimer = (storageKey = "verification_backoff") => {
    const [targetTime, setTargetTime] = useState(0);
    const [attempts, setAttempts] = useState(0);
    const isTimerActive = targetTime > Date.now();

    useEffect(() => {
        const saved = localStorage.getItem(storageKey);
        if (saved) {
            const { lastSentAt, attemptCount } = JSON.parse(saved);
                const waitMs =
                    BACKOFF_SECONDS[
                        Math.min(attemptCount - 1, BACKOFF_SECONDS.length - 1)
                    ] * 1000;
                const expiry = lastSentAt + waitMs;
                setAttempts(attemptCount);
                setTargetTime(expiry);
            }
    }, [storageKey]);

    const triggerResend = async () => {
        const handleNewAttempt = () => {
            const newAttemptCount = attempts + 1;
            const waitMs =
                BACKOFF_SECONDS[
                    Math.min(newAttemptCount - 1, BACKOFF_SECONDS.length - 1)
                ] * 1000;
            const newTarget = Date.now() + waitMs;

            setTargetTime(newTarget);
            setAttempts(newAttemptCount);

            localStorage.setItem(
                storageKey,
                JSON.stringify({
                    lastSentAt: Date.now(),
                    attemptCount: newAttemptCount,
                }),
            );
        };

        try {
            await authService.resendVerificationEmail();
            handleNewAttempt();
            toast.success(
                "Verification email resent! Please check your inbox.",
            );
        } catch (error) {
            if (error.response?.status === 409) {
                toast.error(
                    "Your verification session has expired. Please log in again to continue verifying your email.",
                );
            } else if (error.response?.status === 429) {
                handleNewAttempt();
                toast.error(
                    "You've requested too many verification emails. Please wait a moment before trying again.",
                );
            } else {
                toast.error(
                    "Failed to resend verification email. Please try again later.",
                );
            }
        }
    };

    return {
        targetTime,
        triggerResend,
        isTimerActive,
        setTargetTime,
        attempts,
    };
};
