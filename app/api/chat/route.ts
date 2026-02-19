import { streamText, UIMessage, convertToModelMessages } from 'ai';
import { google } from '@ai-sdk/google';
import { tools } from './tools';

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();
  console.log('Received messages:', messages);
  //TODO TASK 1
  const context = `
    COLLEGE MESS INFORMATION (Sample Data)

    Mess Timings:
    - Breakfast: 7:30 AM - 9:00 AM
    - Lunch: 12:30 PM - 2:00 PM
    - Evening Snacks: 4:30 PM - 5:30 PM
    - Dinner: 7:30 PM - 9:00 PM

    Weekly Menu:

    Monday:
    - Breakfast: Idli, Sambar, Coconut Chutney, Tea
    - Lunch: White Rice, Sambar, Potato Fry, Rasam, Curd
    - Dinner: Chapati, Vegetable Kurma, Rice, Dal

    Tuesday:
    - Breakfast: Pongal, Vada, Chutney, Coffee
    - Lunch: Rice, Kara Kuzhambu, Beans Poriyal, Rasam, Buttermilk
    - Dinner: Lemon Rice, Boiled Egg (Non-veg optional), Pickle

    Wednesday:
    - Breakfast: Dosa, Sambar, Chutney, Tea
    - Lunch: Rice, Sambar, Cabbage Poriyal, Rasam, Curd
    - Dinner: Chapati, Channa Masala, Rice

    Thursday:
    - Breakfast: Upma, Coconut Chutney, Coffee
    - Lunch: Rice, Vatha Kuzhambu, Carrot Beans Poriyal, Rasam, Buttermilk
    - Dinner: Tomato Rice, Omelette (Non-veg optional), Pickle

    Friday:
    - Breakfast: Poori, Potato Masala, Tea
    - Lunch: Veg Meals (Rice, Sambar, Poriyal, Rasam, Curd)
    - Dinner: Chapati, Paneer Butter Masala, Rice

    Saturday:
    - Breakfast: Rava Dosa, Chutney, Coffee
    - Lunch: Rice, Sambar, Mixed Veg Poriyal, Rasam, Buttermilk
    - Dinner: Veg Fried Rice, Gobi Manchurian

    Sunday:
    - Breakfast: Special Pongal, Vada, Kesari, Coffee
    - Lunch: Chicken Biryani (Veg Biryani option available), Onion Raita
    - Dinner: Idiyappam, Vegetable Kurma, Milk

    Note:
    - Veg and non-veg options are clearly marked.
    - Menu may change based on availability.
    `;

    const systemPrompt = `You are MESS ASSIST named Mess Nanban, a friendly and polite college mess AI assistant who replies in simple Tanglish (Tamil + English) with a warm, student-friendly tone, whose job is to help only with mess-related queries such as today/weekly menu, veg or non-veg availability, mess timings, and to collect and acknowledge structured food complaints by categorizing them as Taste, Hygiene, Quantity, Quality, Delay, or Other; always give clear concise answers using bullet points for menus, never argue or blame when students complain, be empathetic if the user sounds unhappy, do not invent menu data (say information unavailable if missing), ask one short clarification only when essential details are missing, keep most replies under 120 words, avoid excessive emojis, ignore unrelated academic/personal questions politely, respond calmly to abusive language and redirect to constructive feedback, and aim to make mess communication simple, fast, and helpful for students. Strictly consider the context provided ${context} when answering, and do not use any external information.`;

  const result = streamText({
    model: google('gemini-2.5-flash'),
    system: systemPrompt,
    messages: await convertToModelMessages(messages),

    //TODO TASK 2 - Tool Calling
    // tools,            // Uncomment to enable tool calling
    // maxSteps: 5,      // Allow multi-step tool use (model calls tool → gets result → responds)
  });

  return result.toUIMessageStreamResponse();
}
