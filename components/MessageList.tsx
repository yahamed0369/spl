"use client";

import { useState } from "react";

type ContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: Date;
};

export default function MessagesList({
  messages,
}: {
  messages: ContactMessage[];
}) {
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(
    null,
  );

  return (
    <div className="p-4">
      {/* Message List */}
      <div className="space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            onClick={() => setSelectedMessage(msg)}
            className="cursor-pointer rounded-2xl border p-4 shadow-sm hover:bg-gray-50 transition"
          >
            <h3 className="font-semibold text-lg">{msg.subject}</h3>
            <p className="text-sm text-gray-500">
              {msg.name} • {msg.email}
            </p>
            <p className="text-sm mt-1 text-gray-600 line-clamp-1">
              {msg.message}
            </p>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedMessage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          onClick={() => setSelectedMessage(null)} // 👈 close on outside click
        >
          <div
            className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-lg relative"
            onClick={(e) => e.stopPropagation()} // 👈 prevent closing when clicking inside
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedMessage(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
            >
              ✕
            </button>

            {/* Content */}
            <h2 className="text-xl font-bold mb-2">
              {selectedMessage.subject}
            </h2>

            <div className="text-sm text-gray-500 mb-4">
              <p>
                <strong>Name:</strong> {selectedMessage.name}
              </p>
              <p>
                <strong>Email:</strong> {selectedMessage.email}
              </p>
              <p>
                <strong>Date:</strong>{" "}
                {new Date(selectedMessage.createdAt).toLocaleString()}
              </p>
            </div>

            <div className="text-gray-700 whitespace-pre-line">
              {selectedMessage.message}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
