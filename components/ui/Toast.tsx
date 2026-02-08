"use client"

type Props = {
  message: string
  type: "success" | "error"
}

export default function Toast({ message, type }: Props) {
  return (
    <div className={
      "fixed bottom-6 right-6 px-4 py-2 rounded text-sm shadow-lg text-white " +
      (type === "success" ? "bg-green-600" : "bg-red-600")
    }>
      {message}
    </div>
  )
}
