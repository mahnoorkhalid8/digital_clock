"use client";

import {useState, useEffect, JSX, useMemo} from "react";
import {Card, CardHeader, CardTitle, CardContent} from "@/components/ui/card";
import {Button} from "@/components/ui/button";

export default function DigitalClock(): JSX.Element {
    const [time, setTime] = useState<Date>(new Date());
    const [is24Hour, setIs24Hour] = useState<boolean>(true);
    const [mounted, setMounted] = useState<boolean>(false);

    useEffect(() => {
        setMounted(true);
        const interval = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(interval);
    }, []);

    const formattedTime = useMemo(() => {
        if (!mounted) return "";
        const hours = is24Hour ? time.getHours() : (time.getHours() % 12) || 12;

        const minutes = time.getMinutes();
        const seconds = time.getSeconds();
        const ampm = is24Hour ? "" : time.getHours() >= 12 ? " PM" : " AM";

        const format = (val: number) => val.toString().padStart(2, "0");
        return `${format(hours)}:${format(minutes)}:${format(seconds)}${ampm}`;
    }, [time, is24Hour, mounted]);

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-tr via-blue-500 to black text-white p-6">
            <Card className="w-fu;; max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 transition-all duration-300 hover:scale-105">
                <CardHeader className="text-center">
                    <CardTitle className="text-3xl font-extrabold text-indigo-950 tracking-tight drop-shadow-lg">
                        Digital Clock
                    </CardTitle>

                    <p className="text-sm text-gray-200 mt-1">
                        See the time update every second.
                    </p>
                </CardHeader>

                <CardContent className="flex flex-col items-center justify-center space-y-6 mt-4">
                    <div className="text-6xl md:text-7xl font-mono font-bold text-indigo-100 tracking-wider">
                        {formattedTime}
                    </div>

                    <div className="flex items-center justify-center gap-3">
                        <Button
                            variant={is24Hour ? "default" : "outline"}
                            onClick={() => setIs24Hour(true)}
                            className={`px-5 py-2 font-semibold rounded-lg transition-all ${
                                is24Hour ? "bg-pink-300 hover:bg-pink-400 text-black"
                                : "border border-gray-400 text-black hover:border-indigo-400"
                            }`}
                            >
                                24-Hour
                        </Button>

                        <Button
                            variant={!is24Hour ? "default" : "outline"}
                            onClick={() => setIs24Hour(false)}
                            className={`px-5 py-2 font-semibold rounded-lg transition-all ${
                                !is24Hour ? "bg-pink-300 hover:bg-pink-400 text-black"
                                : "border border-gray-400 text-black hover:border-indigo-400"
                            }`}
                            >
                                12-Hour
                        </Button>
                    </div>

                    <p className="text-xs text-gray-300 mt-6">
                        Built with ❤️ by <b>MAHNOOR KHALID</b>
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}