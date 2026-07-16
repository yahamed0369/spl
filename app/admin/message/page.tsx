import { db } from "@/lib/prisma";
import MessagesList from "@/components/MessageList";

// async function page() {
//   // Fetch messages from the database
//   const messages = await db.contactMessage.findMany({
//     orderBy: {
//       createdAt: "desc",
//     },
//   });
//   if (messages.length === 0) {
//     return (
//       <div className="flex items-center justify-center min-h-screen">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
//           <p>Loading...</p>
//         </div>
//       </div>
//     );
//   }
//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-6">Contact Messages</h1>
//       <MessagesList messages={messages} />
//     </div>
//   );
// }
async function page() {
  try {
    const messages = await db.contactMessage.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    if (messages.length === 0) {
      return <div>No messages found.</div>;
    }

    return <MessagesList messages={messages} />;
  } catch (err) {
    console.error(err);

    return <div>Failed to load messages.</div>;
  }
}

export default page;
