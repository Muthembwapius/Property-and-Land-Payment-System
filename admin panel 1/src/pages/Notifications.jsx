// src/pages/Notifications.jsx
import React from "react";
import { useNotifications } from "../context/NotificationContext";
import { Card, CardContent } from "@/components/ui/card"; // shadcn UI
import { Bell } from "lucide-react";

const Notifications = () => {
  const { notifications } = useNotifications();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold flex items-center gap-2">
        <Bell className="w-6 h-6 text-blue-600" />
        Notifications
      </h1>

      {notifications.length === 0 ? (
        <p className="text-gray-500 mt-4">No notifications yet.</p>
      ) : (
        <div className="mt-4 grid gap-4">
          {notifications.map((n, idx) => (
            <Card
              key={idx}
              className={`shadow-md rounded-2xl border-l-4 ${
                n.type === "payment"
                  ? "border-blue-500"
                  : n.type === "success"
                  ? "border-green-500"
                  : "border-gray-400"
              }`}
            >
              <CardContent className="p-4">
                <p className="text-gray-800">{n.message}</p>
                {n.transactionId && (
                  <p className="text-sm text-gray-500 mt-1">
                    Transaction ID:{" "}
                    <span className="font-mono">{n.transactionId}</span>
                  </p>
                )}
                {n.parcelNumber && (
                  <p className="text-sm text-gray-500">
                    Parcel: {n.parcelNumber}
                  </p>
                )}
                {n.fullName && (
                  <p className="text-sm text-gray-500">User: {n.fullName}</p>
                )}
                <p className="text-xs text-gray-400 mt-2">
                  {new Date().toLocaleString()}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;
