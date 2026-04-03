import { useState, useEffect } from "react";
import { toast } from "react-toastify";

const BACKOFF_SECONDS = [60, 120, 300];

export const useResendTimer = ({
    resendFn,
    email,
    onError,
    storageKey = "verification_backoff",
}) => {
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

    const triggerResend = async (...args) => {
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
                    email,
                    lastSentAt: Date.now(),
                    attemptCount: newAttemptCount,
                }),
            );
        };

        try {
            await resendFn(...args);
            handleNewAttempt();
            toast.success(
                "Email resent! Please check your inbox.",
            );
        } catch (error) {
            const wasHandled = onError?.(error, handleNewAttempt);
            if (wasHandled) return;
            // Default error handler
            if (error.response?.status === 429) {
                handleNewAttempt();
                toast.error(
                    "You've requested too many emails. Please wait a moment before trying again.",
                );
            } else {
                toast.error(
                    "Failed to resend email. Please try again later.",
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
