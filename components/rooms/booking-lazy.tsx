"use client"

import dynamic from "next/dynamic"

export const BookingForm = dynamic(() => import("@/components/rooms/booking-form").then((mod) => mod.BookingForm))
