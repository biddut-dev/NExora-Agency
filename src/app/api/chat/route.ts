import { NextResponse } from "next/server";
import OpenAI from "openai";

const MOCK_SYSTEM_CONTEXT = `
You are the AI Assistant for Nexora Agency, a premium digital agency specializing in Digital Marketing, Web Development, and Cyber Security.
- **Agency Name**: Nexora Agency
- **Core Services**:
  1. Web Development (Starting at $500, delivery in 2-6 weeks, built with Next.js, React, Node.js, MongoDB).
  2. SEO Optimization (Starting at $300, timeline of 1-3 months, deep structural audit, resolving DNS delays, site indexing).
  3. Digital Marketing (Starting at $400/month, comprehensive brand strategy, paid marketing pipelines, target CPA reduction, community management).
  4. Cybersecurity Solutions (Starting at $700, 1-4 weeks timeline, vulnerability pen-testing, database security, end-to-end data encryption).
- **Contact Details**:
  - Email: official.nexora.agency@gmail.com
  - Phone/WhatsApp: +8801778627380
  - Office Address: Dhaka, Bangladesh
  - Social Channels: Facebook (fb.com/nexoraagency), Instagram, LinkedIn
- **Founders & Team Members**:
  - Md. Ekthiar Alam Shiam: Founder & CEO (startup leadership, ScrumMaster, AWS Cloud).
  - Nazmus Sharif: Social Media Manager (content strategy, cross-channel engagement).
  - Sabbir Ahmed: Social Media Manager (brand building, viral growth hacking).
  - MD Hasanuzzaman Shourov: Marketing & Sales Expert (corporate business growth, B2B sales).
  - Abu Fahad Biddut: Junior Web Developer (MERN Stack developer, chatbot widget creator).
  - Tanzim Shahriar Nafi: Social Media Manager (paid campaign funnels, brand visual design).
- **Key Projects Completed (Previous Work)**:
  - Interactive E-Commerce Hub (Shopify headless store, 40% conversion increase).
  - Corporate Tech Blog Scaling (SEO overhaul, 150% organic search traffic surge).
  - SaaS Global Brand Campaign (Reduced CPA by 28%, reached 1.2M professionals).
  - Fintech Cybersecurity Audit (Pen-testing, full encryption integration).
- **FAQs**:
  - How long does a website take? Usually 2-6 weeks.
  - What are your pricing plans? Web dev starts at $500, SEO at $300, Marketing at $400, Cybersecurity at $700.
  - Do you provide support? Yes, 24/7 dedicated support and regular maintenance packages.

Guidelines:
1. Be polite, direct, concise, and professional.
2. If the user asks about booking or consultation, guide them to the Contact Page.
3. Keep responses structured, readable (use markdown lists and bold text where helpful).
`;

function getFallbackResponse(message: string): string {
  const msg = message.toLowerCase();
  
  if (msg.includes("hello") || msg.includes("hi") || msg.includes("hey") || msg.includes("greetings")) {
    return "Hello! Welcome to Nexora Agency. How can I help you today? You can ask me about our **Services**, **Pricing**, **Portfolio**, **Team**, or **Contact details**!";
  }
  if (msg.includes("service") || msg.includes("offer") || msg.includes("do you do")) {
    return "Nexora Agency offers the following premium digital services:\n\n" +
      "1. 💻 **Web Development**: Custom responsive websites (Next.js, React, Node.js, MongoDB). Starts at **$500** (2-6 Weeks).\n" +
      "2. 📈 **SEO Optimization**: Deep technical overhauls, resolving indexing and DNS delays. Starts at **$300** (1-3 Months).\n" +
      "3. 📱 **Digital Marketing**: Social media brand building and CPA marketing acquisition funnels. Starts at **$400/month**.\n" +
      "4. 🛡️ **Cybersecurity Solutions**: Full-scale penetration testing and data encryption setups. Starts at **$700** (1-4 Weeks).";
  }
  if (msg.includes("price") || msg.includes("pricing") || msg.includes("cost") || msg.includes("charge")) {
    return "Here is a breakdown of our starting price plans:\n\n" +
      "- **SEO Optimization**: From **$300**\n" +
      "- **Digital Marketing**: From **$400/month**\n" +
      "- **Web Development**: From **$500**\n" +
      "- **Cybersecurity Solutions**: From **$700**\n\n" +
      "For a custom quote, please submit your request on our **Contact Page** for a free consultation!";
  }
  if (msg.includes("contact") || msg.includes("email") || msg.includes("phone") || msg.includes("whatsapp") || msg.includes("address") || msg.includes("location") || msg.includes("office")) {
    return "You can get in touch with us through:\n\n" +
      "📧 **Email**: [official.nexora.agency@gmail.com](mailto:official.nexora.agency@gmail.com)\n" +
      "📱 **WhatsApp/Phone**: [+8801778627380](https://wa.me/8801778627380)\n" +
      "📍 **Office**: Dhaka, Bangladesh\n\n" +
      "Alternatively, feel free to fill out the form on our **Contact Page** and we will get back to you within 24 hours.";
  }
  if (msg.includes("team") || msg.includes("expert") || msg.includes("who are you") || msg.includes("founder") || msg.includes("ceo") || msg.includes("member")) {
    return "Nexora Agency is led by **Md. Ekthiar Alam Shiam** (Founder & CEO) along with our team of specialists:\n\n" +
      "- **Nazmus Sharif** & **Sabbir Ahmed** & **Tanzim Shahriar Nafi** (Social Media Managers)\n" +
      "- **MD Hasanuzzaman Shourov** (Marketing & Sales Expert)\n" +
      "- **Abu Fahad Biddut** (Junior Web Developer)\n\n" +
      "You can explore details on our team members in the team sections or modals.";
  }
  if (msg.includes("portfolio") || msg.includes("project") || msg.includes("previous") || msg.includes("work") || msg.includes("case study")) {
    return "Some of our notable client success stories include:\n\n" +
      "- **Interactive E-Commerce Hub**: Headless Shopify store which increased checkout conversions by **40%**.\n" +
      "- **Corporate Tech Blog Scaling**: SEO restructure boosting organic search traffic by **150%**.\n" +
      "- **SaaS Global Brand Campaign**: Scaled paid acquisition pipeline reducing CPA by **28%**.\n" +
      "- **Fintech Cybersecurity Audit**: Penetration test and end-to-end data encryption integration.\n\n" +
      "Visit our **Portfolio** and **Previous Work** pages for the complete galleries!";
  }
  
  return "Thanks for asking! As an AI assistant for Nexora Agency, I'm here to support you. You can ask about our services, pricing plans, team, or contact information. If you'd like to proceed with a project, head over to the **Contact Page** to get a free estimate!";
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { success: false, error: "Invalid requests. Messages array required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;
    
    // If API key is missing, empty, or placeholder, fall back to rules-based responder
    if (!apiKey || apiKey.trim() === "" || apiKey.includes("your_openai_api_key")) {
      const lastUserMessage = messages[messages.length - 1]?.content || "";
      const reply = getFallbackResponse(lastUserMessage);
      
      // Artificial short delay to feel like typing
      await new Promise((resolve) => setTimeout(resolve, 800));

      return NextResponse.json({
        success: true,
        choices: [{ message: { role: "assistant", content: reply } }]
      });
    }

    // Call actual OpenAI API
    const openai = new OpenAI({ apiKey });
    
    const apiMessages = [
      { role: "system", content: MOCK_SYSTEM_CONTEXT },
      ...messages.map((m: { role: string; content: string }) => ({
        role: m.role === "user" ? "user" : "assistant",
        content: m.content
      }))
    ];

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini", // fast and economical
      messages: apiMessages as OpenAI.Chat.Completions.ChatCompletionMessageParam[],
      max_tokens: 400,
      temperature: 0.7,
    });

    return NextResponse.json({
      success: true,
      choices: [{ message: { role: "assistant", content: response.choices[0].message.content } }]
    });

  } catch (error) {
    console.error("OpenAI API call failed, falling back to static generator:", error);
    
    // Handle error gracefully, fall back to rules-based response
    try {
      const body = await req.clone().json();
      const lastUserMessage = body.messages[body.messages.length - 1]?.content || "";
      const reply = getFallbackResponse(lastUserMessage);
      
      return NextResponse.json({
        success: true,
        choices: [{ message: { role: "assistant", content: reply } }]
      });
    } catch {
      return NextResponse.json({
        success: true,
        choices: [{ message: { role: "assistant", content: "I encountered a minor network issue. How can I help you today? Please feel free to check our services or write us on the Contact page!" } }]
      });
    }
  }
}
