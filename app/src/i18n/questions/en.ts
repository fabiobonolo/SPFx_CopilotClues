// Automatisch erzeugt aus dem deutschen Fragekatalog. Positionen von clues/answers/why entsprechen dem Original.
import type { QText } from "./types";

export const EN: Record<string, QText> = {
 "enduser-chat-001": {
  "product": "Copilot Chat",
  "question": "Who am I?",
  "clues": [
   "I answer questions based on public web information.",
   "With the right license, I can also understand your work data.",
   "I'm especially good at research, summaries and first drafts.",
   "You can reach me in the Microsoft Copilot app, in the browser and in Edge."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in Word",
   "Copilot Cowork",
   "Copilot Studio"
  ],
  "explanation": "Copilot Chat is the starting point for questions, research and drafts. Unlike Copilot in Word, it doesn't work inside a single document but across apps in a chat. Without a premium license it's web-based, so you have to upload work content yourself.",
  "why": [
   "Copilot Chat is the central chat experience – web-based, and with a premium license also grounded in your work data.",
   "Copilot Chat works exclusively with work data and never has web access.",
   "Copilot Chat is primarily a tool for building your own agents."
  ],
  "reviewReason": null
 },
 "enduser-word-001": {
  "product": "Copilot in Word",
  "question": "Who am I?",
  "clues": [
   "I help you right where your document takes shape.",
   "I can revise, summarize and restructure text.",
   "On request, I create a first draft – even based on other files.",
   "What I produce is editable body text with headings and paragraphs."
  ],
  "answers": [
   "Copilot in Word",
   "Copilot in OneNote",
   "Copilot Chat",
   "Copilot in Outlook"
  ],
  "explanation": "Copilot in Word drafts, revises and summarizes documents – right inside the document. Copilot Chat can also produce text, but continuing to work on it with structure and formatting goes better in Word.",
  "why": [
   "The task happens in the document itself – the in-app Copilot has the document context right at hand.",
   "Word is the only app where Copilot can generate text at all.",
   "Copilot in Word works only with web data and never with files."
  ],
  "reviewReason": null
 },
 "enduser-teams-001": {
  "product": "Copilot in Teams",
  "question": "Who am I?",
  "clues": [
   "I'm there when you talk together.",
   "I can transcribe and summarize meetings.",
   "I keep track of tasks and open items.",
   "If you join late, I'll tell you what's been discussed so far."
  ],
  "answers": [
   "Copilot in Teams",
   "Copilot in Outlook",
   "Copilot in OneNote",
   "Copilot Cowork"
  ],
  "explanation": "Copilot in Teams summarizes and transcribes meetings and captures tasks. Copilot in Outlook helps more with communication before and after the meeting – not during the conversation.",
  "why": [
   "Copilot in Teams has the meeting context, including the transcript, so it can summarize both live and afterwards.",
   "Copilot in Teams automatically reads all of the participants' emails.",
   "Meetings can only be summarized with Copilot Cowork."
  ],
  "reviewReason": null
 },
 "enduser-outlook-001": {
  "product": "Copilot in Outlook",
  "question": "Who am I?",
  "clues": [
   "I live in your inbox.",
   "I summarize long threads.",
   "I draft replies in the right tone.",
   "With coaching tips, I improve the clarity and impact of your message."
  ],
  "answers": [
   "Copilot in Outlook",
   "Copilot in Teams",
   "Copilot Chat",
   "Copilot in Word"
  ],
  "explanation": "Copilot in Outlook drafts emails, summarizes threads and gives coaching tips on clarity, sentiment and tone. Copilot Chat could write a draft, but it doesn't automatically know the thread you're replying to.",
  "why": [
   "The in-app Copilot knows the open thread and can work directly in the reply window.",
   "Only Outlook is allowed to read emails; all other Copilots are excluded from it.",
   "Coaching tips are available exclusively in Copilot Studio."
  ],
  "reviewReason": null
 },
 "enduser-excel-001": {
  "product": "Copilot in Excel",
  "question": "Who am I?",
  "clues": [
   "I love working with numbers in spreadsheets.",
   "I explain trends and anomalies in your data.",
   "I suggest formulas and explain them.",
   "I create charts and visualizations."
  ],
  "answers": [
   "Copilot in Excel",
   "Copilot in PowerPoint",
   "Copilot Chat",
   "Copilot Studio"
  ],
  "explanation": "Copilot in Excel analyzes data and produces insights, formulas and visualizations. PowerPoint can display charts, but the actual analysis belongs in the spreadsheet.",
  "why": [
   "The analysis needs the spreadsheet structure – and that's exactly where Copilot in Excel works.",
   "Copilot in Excel only works with data from the internet.",
   "Copilot can't explain formulas, only calculate them."
  ],
  "reviewReason": null
 },
 "enduser-ppt-001": {
  "product": "Copilot in PowerPoint",
  "question": "Who am I?",
  "clues": [
   "I think in slides.",
   "I create a presentation from a prompt or an existing document.",
   "I summarize long presentations.",
   "I change formatting across all slides at once."
  ],
  "answers": [
   "Copilot in PowerPoint",
   "Copilot in Word",
   "Copilot Cowork",
   "Copilot in OneNote"
  ],
  "explanation": "Copilot in PowerPoint creates presentations from prompts or existing content, summarizes them and changes formatting across the whole deck. Cowork only pays off when several analysis and research steps are needed before the presentation.",
  "why": [
   "For a presentation based on a clear source, the in-app Copilot is enough – Cowork would be a detour.",
   "Only Copilot Cowork can create presentations.",
   "Copilot in PowerPoint can't use existing documents as a basis."
  ],
  "reviewReason": null
 },
 "enduser-onenote-001": {
  "product": "Copilot in OneNote",
  "question": "Who am I?",
  "clues": [
   "I'm at home in your digital notebook.",
   "I draft plans, ideas and lists.",
   "I summarize your notes.",
   "I help organize loose thoughts across pages and sections."
  ],
  "answers": [
   "Copilot in OneNote",
   "Copilot in Word",
   "Copilot in Teams",
   "Copilot in Loop"
  ],
  "explanation": "Copilot in OneNote helps you draft plans, ideas and lists and summarize notes. Word is the stronger choice when the result needs to become a formal document.",
  "why": [
   "The content exists as notes – Copilot in OneNote works directly on those pages.",
   "OneNote notes are fundamentally invisible to Copilot.",
   "Copilot in OneNote is only available to administrators."
  ],
  "reviewReason": null
 },
 "enduser-cowork-001": {
  "product": "Copilot Cowork",
  "question": "Who am I?",
  "clues": [
   "I don't just answer a question – I take on an entire work assignment.",
   "I plan multiple steps and work through them one after another.",
   "I can use projects, previous chats and tasks as context.",
   "Before I change anything, I ask for your approval."
  ],
  "answers": [
   "Copilot Cowork",
   "Copilot Chat",
   "Agent Builder",
   "Copilot Studio"
  ],
  "explanation": "Copilot Cowork is designed for multistep tasks: it plans, works through several steps and delivers a finished result. Copilot Chat answers individual questions; Agent Builder builds reusable agents.",
  "why": [
   "Cowork takes on entire assignments across multiple steps and sources – not just individual answers.",
   "Cowork is a low-code tool for building agents.",
   "Cowork replaces the Microsoft 365 apps and doesn't need any approvals."
  ],
  "reviewReason": null
 },
 "enduser-workiq-001": {
  "product": "Work IQ",
  "question": "Who am I?",
  "clues": [
   "I'm not a program you open, but an intelligence layer.",
   "I bring context from emails, files, meetings and chats into Copilot's answers.",
   "I can be switched on and off.",
   "I respect your permissions: I only use what you have access to."
  ],
  "answers": [
   "Work IQ",
   "Web grounding",
   "Copilot Search",
   "Copilot Studio"
  ],
  "explanation": "Work IQ enriches Copilot's answers with work context – emails, files, meetings, calendar and relationships. Web grounding, on the other hand, provides public information from the internet.",
  "why": [
   "Work IQ is the layer that grounds Copilot in your work context – within the limits of your permissions.",
   "Work IQ searches public websites exclusively.",
   "Work IQ is a separate app you open instead of Copilot."
  ],
  "reviewReason": null
 },
 "enduser-search-001": {
  "product": "Copilot Search",
  "question": "Who am I?",
  "clues": [
   "I'm search – but with AI.",
   "I find content across all Microsoft 365 apps.",
   "I can also include connected data sources outside Microsoft.",
   "From my results, you can switch seamlessly into chat."
  ],
  "answers": [
   "Copilot Search",
   "Copilot Chat",
   "Work IQ",
   "SharePoint Advanced Management"
  ],
  "explanation": "Copilot Search is the AI-powered, universal search across Microsoft 365 and connected sources. If you want to keep thinking after finding something, switch to Copilot Chat.",
  "why": [
   "Copilot Search finds first – chat then goes deeper. The two work hand in hand.",
   "Copilot Search can only find files on your local PC.",
   "Copilot Search is an admin tool for cleaning up sites."
  ],
  "reviewReason": null
 },
 "enduser-web-001": {
  "product": "Web grounding",
  "question": "Who am I?",
  "clues": [
   "I connect Copilot with up-to-date information from the public internet.",
   "To do this, Copilot sends a search query to Bing in the background.",
   "I'm ideal for market research, news and public facts.",
   "Administrators can allow or disable me via policy."
  ],
  "answers": [
   "Web grounding",
   "Work IQ",
   "Copilot Search",
   "Microsoft Graph Connectors"
  ],
  "explanation": "With web grounding, Copilot generates a search query to Bing to enrich answers with public information. Work IQ, on the other hand, provides work context from your organization.",
  "why": [
   "Web grounding brings in public knowledge – for internal facts you need work grounding.",
   "Web grounding sends your files to public websites.",
   "Web grounding is only available in Copilot Studio."
  ],
  "reviewReason": null
 },
 "enduser-loop-001": {
  "product": "Copilot in Loop",
  "question": "Who am I?",
  "clues": [
   "I work in a shared workspace.",
   "Several people keep editing my results at the same time.",
   "I help with brainstorming and structuring on shared pages.",
   "My content can be shared as components in Teams or Outlook."
  ],
  "answers": [
   "Copilot in Loop",
   "Copilot in OneNote",
   "Copilot in Word",
   "Copilot in Teams"
  ],
  "explanation": "Copilot in Loop supports joint brainstorming and structuring in Loop pages and components that are shared in Teams and Outlook. OneNote is more of a personal or team notebook.",
  "why": [
   "Loop is designed for simultaneous collaboration on shareable components.",
   "Loop content can't be shared.",
   "Copilot in Loop replaces Teams meetings."
  ],
  "reviewReason": null
 },
 "enduser-usecase-001": {
  "product": "Copilot Cowork",
  "question": "Which Copilot experience fits best?",
  "clues": [
   "I have five long email threads, three sets of meeting minutes and several files about one customer.",
   "I want to turn them into a consolidated project status with risks, decisions and next steps."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in Outlook",
   "Copilot Cowork",
   "Agent Builder"
  ],
  "explanation": "The task involves several information sources, analysis steps and a defined end result. For a single summary, Copilot Chat would be enough. For the whole work assignment, Cowork is the better fit.",
  "why": [
   "Multiple sources, multiple steps and a finished deliverable point to Cowork.",
   "Because emails are involved, it has to be Copilot in Outlook.",
   "You first need a separate agent for every customer."
  ],
  "reviewReason": null
 },
 "enduser-usecase-002": {
  "product": "Copilot Chat",
  "question": "Which Copilot experience fits best?",
  "clues": [
   "You want to know which project decisions were made in emails, meetings and files."
  ],
  "answers": [
   "Copilot Chat with work grounding",
   "Copilot Chat with web data only",
   "Copilot in Excel",
   "Copilot Studio"
  ],
  "explanation": "The answer lies in your work data. Copilot Chat with work grounding (Microsoft Graph and Work IQ) finds it across emails, meetings and files. Web data alone knows nothing about your project decisions.",
  "why": [
   "The information you're looking for is in work data – so you need work grounding.",
   "Web data contains all internal decisions as soon as they're made.",
   "Decisions can only be found with a custom-built agent."
  ],
  "reviewReason": null
 },
 "enduser-decide-001": {
  "product": "Copilot Cowork",
  "question": "Make a choice: Which solution fits better?",
  "clues": [
   "You want to create a complete management presentation from several sources, including analysis and recommendations."
  ],
  "answers": [
   "Copilot in PowerPoint",
   "Copilot Cowork"
  ],
  "explanation": "Copilot in PowerPoint is strong when the content already exists. Here, several sources first have to be analyzed and recommendations derived – that's a multistep assignment for Cowork, which also creates the presentation at the end.",
  "why": [
   "Analysis from multiple sources plus a finished deck is a multistep assignment.",
   "PowerPoint fundamentally can't create presentations.",
   "Management presentations must not be created with Copilot."
  ],
  "reviewReason": null
 },
 "enduser-myth-001": {
  "product": "Responsible use",
  "question": "Myth or fact?",
  "clues": [
   "“If a Copilot answer sounds convincing, there's no need to check it anymore.”"
  ],
  "answers": [
   "Myth",
   "Fact"
  ],
  "explanation": "Generative AI answers aren't guaranteed to be 100% correct. Microsoft explicitly recommends checking results before passing them on – citations help with that. A convincing tone is no substitute for fact-checking.",
  "why": [
   "Generative AI can sound convincing and still be wrong – checking remains a must.",
   "Copilot checks every answer against the internet itself, so it's always correct.",
   "Only answers from Word need to be checked."
  ],
  "reviewReason": null
 },
 "enduser-usecase-003": {
  "product": "Copilot Cowork",
  "question": "Which Copilot experience fits best?",
  "clues": [
   "I compare three Excel files, identify discrepancies and write an explanatory text for management."
  ],
  "answers": [
   "Copilot in Excel",
   "Copilot Cowork",
   "Copilot in Word",
   "Existing HR agent"
  ],
  "explanation": "An analysis and reporting scenario with several work steps: compare files, spot discrepancies, write text. For a single spreadsheet, Copilot in Excel would be ideal – across three files plus a management text, Cowork is the better choice.",
  "why": [
   "Multiple files plus a second deliverable turn this into a multistep assignment.",
   "Excel files can only be read by Copilot in Word.",
   "Only an HR agent can detect discrepancies."
  ],
  "reviewReason": null
 },
 "enduser-prompt-001": {
  "product": "Prompting",
  "question": "Which prompt best fixes the weak prompt?",
  "clues": [
   "Weak prompt: “Make me a summary.”"
  ],
  "answers": [
   "Summarize the “Brunner AG quote” email thread from the last two weeks in five bullet points: decisions, open questions, next steps with owners.",
   "Please make me a really good summary.",
   "Summary. Fast. Everything.",
   "Summarize everything you can find on the internet about quotes."
  ],
  "explanation": "A good prompt states the goal, source, time frame and desired format. Politeness or urgency alone doesn't improve the result.",
  "why": [
   "It names the source, time frame, structure and scope – Copilot knows what “done” means.",
   "It's the shortest, and short prompts always deliver the best results.",
   "It uses the internet and is therefore more complete."
  ],
  "reviewReason": null
 },
 "enduser-myth-002": {
  "product": "Permissions",
  "question": "Myth or fact?",
  "clues": [
   "“Copilot only shows me content from my organization that I have at least read access to.”"
  ],
  "answers": [
   "Fact",
   "Myth"
  ],
  "explanation": "Copilot only shows organizational data that the person has at least read access to. That's why clean permissions matter so much: overshared content becomes discoverable for Copilot too. Copilot, however, has no special access beyond your own permissions.",
  "why": [
   "Copilot uses the same permission models as the other Microsoft 365 services.",
   "Copilot has administrator rights and sees everything.",
   "Copilot only sees content that's marked as “approved for Copilot”."
  ],
  "reviewReason": null
 },
 "enduser-odd-001": {
  "product": "Copilot in Outlook",
  "question": "Odd one out: Which task does NOT fit Copilot in Outlook?",
  "clues": [
   "Three tasks typically belong to Copilot in Outlook – one doesn't."
  ],
  "answers": [
   "Summarize a long thread",
   "Write a draft reply in the right tone",
   "Get coaching tips on the clarity of a message",
   "Design a slide master for a presentation"
  ],
  "explanation": "Summarizing, drafting and coaching are typical Outlook tasks. Slides and deck-wide formatting belong to Copilot in PowerPoint.",
  "why": [
   "Designing slides is a PowerPoint task – Outlook is meant for email communication.",
   "Outlook can't summarize threads.",
   "Coaching tips are only available in Teams."
  ],
  "reviewReason": null
 },
 "enduser-nba-001": {
  "product": "Responsible use",
  "question": "What's the sensible next step?",
  "clues": [
   "Copilot has summarized a draft contract. You want to send the summary to the executive team."
  ],
  "answers": [
   "Open the cited sources and check the key statements against the original",
   "Send it right away – Copilot has read the document, after all",
   "Repeat the same prompt five times until you like the answer",
   "Pass the summary on to another agent without context"
  ],
  "explanation": "Copilot delivers drafts and summaries that you check before passing them on. Citations make checking quick; responsibility for the content stays with you. Simply repeating the prompt is no substitute for this check.",
  "why": [
   "For decision documents, responsibility for the content stays with a human.",
   "Contract summaries are legally binding and don't need to be checked.",
   "Repeating replaces checking because errors average out."
  ],
  "reviewReason": null
 },
 "enduser-decide-002": {
  "product": "Copilot in Outlook",
  "question": "Make a choice: Which solution fits better?",
  "clues": [
   "You want to make a single long email to a customer shorter and friendlier."
  ],
  "answers": [
   "Copilot in Outlook",
   "Copilot Cowork"
  ],
  "explanation": "Rewording a single email is a classic in-app task. Cowork pays off for multistep assignments – here it would be a detour.",
  "why": [
   "One step, one deliverable, right in the app – the in-app Copilot is fastest.",
   "Cowork isn't allowed to write emails.",
   "Outlook can't change the tone of an email."
  ],
  "reviewReason": null
 },
 "enduser-tool-001": {
  "product": "Copilot Studio",
  "question": "What should this case be solved with?",
  "clues": [
   "A process needs to start automatically with every new row in a SharePoint list, request an approval and then send a Teams message."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Not a classic chat scenario. What's needed here is an event-driven workflow, for example via Copilot Studio or Power Automate. A prompt doesn't start on its own every time a new list row appears.",
  "why": [
   "Trigger, approval and notification make up an automated process – not a prompt.",
   "Copilot Chat can permanently monitor every list change.",
   "Approvals may only be requested by email."
  ],
  "reviewReason": null
 },
 "enduser-tool-002": {
  "product": "Copilot Chat",
  "question": "What should this case be solved with?",
  "clues": [
   "You need a quick explanation of what a technical term from an industry article means."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "A quick knowledge question with a public background is a typical chat case. Neither an agent nor a multistep assignment is needed.",
  "why": [
   "A single question using web knowledge – that's exactly what Copilot Chat is for.",
   "You always need your own agent for terminology.",
   "You should never use Copilot to clarify technical terms."
  ],
  "reviewReason": null
 },
 "enduser-tool-003": {
  "product": "Copilot in Word",
  "question": "What should this case be solved with?",
  "clues": [
   "You want to rewrite a Word document you're currently editing in plainer language."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "The document is open and the task is clearly defined: Copilot in Word rewrites directly in the document. A detour via chat only means extra copy-and-paste work.",
  "why": [
   "Working on the open document is a job for the in-app Copilot.",
   "Rewriting is only possible with Cowork.",
   "Word documents must not be changed with Copilot."
  ],
  "reviewReason": null
 },
 "enduser-tool-004": {
  "product": "Agents",
  "question": "What should this case be solved with?",
  "clues": [
   "Your company has deployed an IT helpdesk agent. You want to know how to set up your VPN profile again."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "If your organization provides a suitable, approved agent, it's the first choice: it knows the internal instructions. Building your own agent would be duplicate work.",
  "why": [
   "An approved agent bundles exactly this knowledge – use it instead of rebuilding it.",
   "Existing agents are only meant for administrators.",
   "Only Copilot in Excel answers VPN questions."
  ],
  "reviewReason": null
 },
 "enduser-tool-005": {
  "product": "Limits of Copilot",
  "question": "What should this case be solved with?",
  "clues": [
   "You need to give binding approval for an employee's payroll."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Binding approvals with legal or financial impact belong with accountable people and the systems designed for them. Copilot can prepare or explain, but the decision stays with a human. A workflow in Copilot Studio would also be wrong here, as long as someone has to take responsibility for the decision itself.",
  "why": [
   "Responsibility for binding decisions can't be delegated to AI.",
   "Copilot Cowork may grant any approval on its own.",
   "Payroll is invisible to Copilot, so it doesn't matter."
  ],
  "reviewReason": null
 },
 "enduser-tool-006": {
  "product": "Copilot Cowork",
  "question": "What should this case be solved with?",
  "clues": [
   "You want customer research, a draft quote and the prep for tomorrow's meeting done in a single assignment."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Three connected work steps with a common goal – that's a typical Cowork assignment. With Copilot Chat, you'd have to kick off each step yourself.",
  "why": [
   "Several related steps with a result – Cowork plans and carries them out.",
   "Research is only possible with Copilot Studio.",
   "Quotes must not be created with Copilot."
  ],
  "reviewReason": null
 },
 "enduser-tool-007": {
  "product": "Agent Builder",
  "question": "What should this case be solved with?",
  "clues": [
   "You want a small assistant that answers questions about team guidelines from a SharePoint folder – without actions."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Agent Builder is suited to simple, focused agents with knowledge sources such as SharePoint. For actions, connectors or workflows, Microsoft points you to Copilot Studio.",
  "why": [
   "Focused, knowledge-based, no actions – that's Agent Builder's sweet spot.",
   "Every agent has to be built with code in Copilot Studio.",
   "SharePoint folders can't serve as knowledge."
  ],
  "reviewReason": null
 },
 "enduser-tool-008": {
  "product": "Copilot in Teams",
  "question": "What should this case be solved with?",
  "clues": [
   "You want to pull the agreed tasks out of yesterday's Teams meeting."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Copilot in Teams summarizes meetings and captures tasks – right in the meeting context. This isn't a multistep assignment. Copilot Cowork would be a detour for this single step.",
  "why": [
   "The meeting context and tasks are right there in Teams.",
   "Only a custom agent can identify tasks from meetings.",
   "Meetings aren't accessible to Copilot."
  ],
  "reviewReason": null
 },
 "maker-agentbuilder-001": {
  "product": "Agent Builder",
  "question": "Who am I?",
  "clues": [
   "I create a focused agent – with no programming skills required.",
   "I can use SharePoint content as knowledge.",
   "I'm suited to simple, focused agents.",
   "For actions, connectors or workflows, you'll be pointed to Copilot Studio."
  ],
  "answers": [
   "Agent Builder",
   "Copilot Studio",
   "Copilot Chat",
   "Copilot Cowork"
  ],
  "explanation": "Agent Builder is suited to simple, focused agents. For low-code actions, connectors or workflows, Microsoft points you to Copilot Studio.",
  "why": [
   "Agent Builder is the fast track to simple, knowledge-based agents.",
   "Agent Builder is designed for complex, multistep business processes.",
   "Agent Builder is an admin portal for assigning licenses."
  ],
  "reviewReason": null
 },
 "maker-studio-001": {
  "product": "Copilot Studio",
  "question": "Who am I?",
  "clues": [
   "I'm a graphical low-code studio.",
   "Agents, workflows and Agent Flows are created in me.",
   "I connect solutions to business systems via prebuilt or custom connectors.",
   "I publish agents to channels such as Teams, Microsoft Copilot or websites."
  ],
  "answers": [
   "Copilot Studio",
   "Agent Builder",
   "Power Automate",
   "Copilot Cowork"
  ],
  "explanation": "Copilot Studio is the low-code studio for agents, workflows and Agent Flows, including connectors and publishing. Agent Builder is the simpler entry point for focused agents.",
  "why": [
   "Agents, workflows, connectors and publishing in one studio – that's Copilot Studio.",
   "Copilot Studio can only be used by pro developers writing code.",
   "Copilot Studio is a reporting tool for licenses."
  ],
  "reviewReason": null
 },
 "maker-knowledge-001": {
  "product": "Knowledge sources",
  "question": "Who am I?",
  "clues": [
   "I'm where an agent gets its knowledge from.",
   "I can be a SharePoint site, a folder or a public website.",
   "The better curated I am, the better the answers get.",
   "I don't determine how the agent behaves – only what it relies on."
  ],
  "answers": [
   "Knowledge sources",
   "Instructions",
   "Tools",
   "Triggers"
  ],
  "explanation": "Knowledge sources provide the content an agent relies on. Instructions, by contrast, control its behavior, and tools enable actions.",
  "why": [
   "Knowledge = what the agent relies on; instructions = how it behaves.",
   "Knowledge sources define the agent's tone and role.",
   "Knowledge sources start flows on a schedule."
  ],
  "reviewReason": null
 },
 "maker-instructions-001": {
  "product": "Instructions",
  "question": "Who am I?",
  "clues": [
   "I'm text, not code.",
   "I describe an agent's role, tone and boundaries.",
   "I define how the agent should handle unclear questions.",
   "Without me, an agent doesn't know how to behave."
  ],
  "answers": [
   "Instructions",
   "Knowledge sources",
   "Tools",
   "Topics"
  ],
  "explanation": "Instructions describe an agent's role, tone, boundaries and approach. They don't replace knowledge or actions – they control how both are used.",
  "why": [
   "Instructions control behavior – so knowledge and tools are used in a targeted way.",
   "Instructions are files the agent quotes facts from.",
   "Instructions are policies visible only to administrators."
  ],
  "reviewReason": null
 },
 "maker-tools-001": {
  "product": "Tools",
  "question": "Who am I?",
  "clues": [
   "I give an agent hands, not just knowledge.",
   "With me, an agent can do something, for example create an entry.",
   "I'm often based on a connector or a flow.",
   "The agent decides when to use me based on context and instructions."
  ],
  "answers": [
   "Tools",
   "Knowledge sources",
   "Instructions",
   "Publishing"
  ],
  "explanation": "Tools let agents perform actions – for example via connectors or flows. Knowledge sources only provide content.",
  "why": [
   "Actions instead of answers: that's what an agent needs tools for.",
   "Tools is just another name for knowledge sources.",
   "Tools are only needed when publishing."
  ],
  "reviewReason": null
 },
 "maker-agentflows-001": {
  "product": "Agent Flows",
  "question": "Who am I?",
  "clues": [
   "I'm the established flow format in Copilot Studio.",
   "My designer is reminiscent of Power Automate.",
   "I run on my own or return results to an agent as a tool.",
   "I can run prompts, call agents and include human review steps."
  ],
  "answers": [
   "Agent Flows",
   "Topics",
   "Knowledge sources",
   "Organizational messages"
  ],
  "explanation": "Agent Flows are the established flow format in Copilot Studio: standalone or as an agent's tool, with prompts, agent calls and human review. Topics, by contrast, structure conversations.",
  "why": [
   "Agent Flows automate processes and can serve an agent as a tool.",
   "Agent Flows are conversation sections with questions and answers.",
   "Agent Flows are admin messages to inactive users."
  ],
  "reviewReason": null
 },
 "maker-connectors-001": {
  "product": "Connectors",
  "question": "Who am I?",
  "clues": [
   "I'm a typed bridge to an interface.",
   "I come in certified or custom versions.",
   "Administrators can allow or block me via data policies.",
   "Power Apps, Power Automate and Copilot Studio access data through me."
  ],
  "answers": [
   "Connectors",
   "Knowledge sources",
   "Instructions",
   "Environments"
  ],
  "explanation": "Connectors link Power Apps, Power Automate and Copilot Studio to services and data. Because they move data, they're subject to the data policies in the Power Platform admin center.",
  "why": [
   "Connectors move data between systems – that's why they're governed.",
   "Connectors are text instructions for an agent's behavior.",
   "Connectors can't be restricted."
  ],
  "reviewReason": null
 },
 "maker-trigger-001": {
  "product": "Triggers",
  "question": "Who am I?",
  "clues": [
   "I'm the starting signal.",
   "I can be a schedule, an event or a manual start.",
   "Without me, an automated flow never gets going.",
   "Example: a new row in a SharePoint list."
  ],
  "answers": [
   "Triggers",
   "Tools",
   "Instructions",
   "Knowledge sources"
  ],
  "explanation": "Triggers start flows – manually, based on events or on a schedule. Tools, by contrast, are actions an agent uses during a task.",
  "why": [
   "The trigger decides when a process starts.",
   "Triggers are knowledge sources with a date.",
   "Triggers only exist in Copilot Chat."
  ],
  "reviewReason": null
 },
 "maker-publishing-001": {
  "product": "Publishing",
  "question": "Who am I?",
  "clues": [
   "I'm the moment an agent becomes available to others.",
   "Testing should happen before me.",
   "I determine which channels an agent appears in.",
   "Administrators can control which agents are allowed in the organization."
  ],
  "answers": [
   "Publishing",
   "Triggers",
   "Knowledge sources",
   "Agent Flows"
  ],
  "explanation": "Publishing makes an agent available in channels such as Teams, Microsoft Copilot or websites. Test first – and think about governance early, because admins decide which agents are allowed.",
  "why": [
   "Publishing opens the agent up to others – so testing and governance come first.",
   "Publishing deletes all of the agent's test data.",
   "Once published, an agent can no longer be changed."
  ],
  "reviewReason": null
 },
 "maker-powerautomate-001": {
  "product": "Power Automate",
  "question": "Who am I?",
  "clues": [
   "I automate recurring processes between apps and services.",
   "I work with triggers and actions.",
   "I'm part of the Power Platform.",
   "My platform's data policies govern which connectors I'm allowed to combine."
  ],
  "answers": [
   "Power Automate",
   "Copilot Chat",
   "Agent Builder",
   "Copilot Cowork"
  ],
  "explanation": "Power Automate automates recurring processes with triggers, actions and connectors. A chat prompt, by contrast, doesn't start on its own every time an event occurs.",
  "why": [
   "Recurring and event-driven – that's workflow automation.",
   "Power Automate is a chat for web research.",
   "Power Automate replaces Copilot in Word."
  ],
  "reviewReason": null
 },
 "maker-evaluations-001": {
  "product": "Evaluations in Copilot Studio",
  "question": "Who am I?",
  "clues": [
   "I check an agent's quality using test sets.",
   "I use a shared grader library.",
   "I'm used both before and after publishing.",
   "I show whether an agent's answers are consistently good."
  ],
  "answers": [
   "Evaluations",
   "Analytics",
   "AI Adoption Score",
   "Purview Audit"
  ],
  "explanation": "Evaluations in Copilot Studio validate quality with test sets and a shared grader library. Analytics, by contrast, show how an agent is used in production.",
  "why": [
   "Measure quality before rollout – not just usage afterwards.",
   "Evaluations measure how many licenses are active.",
   "Evaluations replace testing before publishing."
  ],
  "reviewReason": null
 },
 "maker-topics-001": {
  "product": "Topics",
  "question": "Who am I?",
  "clues": [
   "I'm a designed section of a conversation.",
   "I consist of connected steps, questions and conditions.",
   "Agents on the standard harness map requests to me.",
   "I make sure dialogs are predictable and structured."
  ],
  "answers": [
   "Topics",
   "Instructions",
   "Knowledge sources",
   "Triggers"
  ],
  "explanation": "Topics are designed conversation sections with steps, questions and conditions. If a request falls outside the topics, the agent can answer from knowledge sources.",
  "why": [
   "Topics give structured dialogs a fixed flow.",
   "Topics are the data policies for connectors.",
   "Topics are usage reports per subject."
  ],
  "reviewReason": null
 },
 "maker-build-001": {
  "product": "Agent Builder",
  "question": "Where should I be built?",
  "clues": [
   "I'm supposed to answer questions about an internal HR policy.",
   "My knowledge base is a selection of SharePoint files.",
   "I don't need any external actions or a complex workflow."
  ],
  "answers": [
   "Agent Builder",
   "Copilot Studio",
   "Copilot Cowork",
   "Copilot in Word"
  ],
  "explanation": "A focused, knowledge-based agent without actions is the typical Agent Builder case. Copilot Studio would be unnecessarily complex for this scope.",
  "why": [
   "Knowledge only, no actions, a clear focus – Agent Builder is enough.",
   "HR topics may only be built in Copilot Studio.",
   "SharePoint files can only be connected with code."
  ],
  "reviewReason": null
 },
 "maker-build-002": {
  "product": "Copilot Studio",
  "question": "Where should I be built?",
  "clues": [
   "I'm not just supposed to explain an HR policy,",
   "but also record a leave request, ask the manager for approval and update the status."
  ],
  "answers": [
   "Agent Builder",
   "Copilot Studio",
   "Copilot Cowork",
   "Copilot Chat"
  ],
  "explanation": "As soon as actions, approvals and status changes come into play, you need Copilot Studio or a connected workflow. Agent Builder is meant for simple, knowledge-based agents.",
  "why": [
   "Actions, approval and a status update require tools and workflows.",
   "Because it's about HR, a knowledge-based agent is enough.",
   "Approvals can only be obtained via Teams chat."
  ],
  "reviewReason": null
 },
 "maker-decide-001": {
  "product": "Agent Builder",
  "question": "Make a choice: Which solution fits better?",
  "clues": [
   "A team wants answers to questions about five internal PDF manuals. Only the team uses the agent, and no actions are needed."
  ],
  "answers": [
   "Agent Builder",
   "Copilot Studio"
  ],
  "explanation": "Small user group, pure knowledge questions, no actions – Agent Builder is quicker to build and easier to maintain. Copilot Studio would only be needed for actions or workflows.",
  "why": [
   "For pure knowledge questions without actions, the simpler builder is enough.",
   "Only Copilot Studio can read PDF files.",
   "Agent Builder may only be used by administrators."
  ],
  "reviewReason": null
 },
 "maker-odd-001": {
  "product": "Agent configuration",
  "question": "Odd one out: What is NOT part of an agent's configuration?",
  "clues": [
   "As a maker, you configure three elements directly in the agent – but not the fourth."
  ],
  "answers": [
   "Instructions",
   "Knowledge sources",
   "Tools",
   "License assignment in the Microsoft 365 admin center"
  ],
  "explanation": "Instructions, knowledge and tools are the building blocks of an agent. Licenses are assigned by administrators in the Microsoft 365 admin center – that's not a maker task.",
  "why": [
   "Licenses are an admin decision, not an agent property.",
   "Instructions are optional and aren't part of the agent.",
   "Tools are only configured by administrators."
  ],
  "reviewReason": null
 },
 "maker-alarm-001": {
  "product": "Connector governance",
  "question": "Governance alert: What's the risk here?",
  "clues": [
   "A maker has built an agent that sends customer data to an external system via an unapproved third-party connector."
  ],
  "answers": [
   "Data leakage via an ungoverned connector – review the data policies",
   "The agent responds too slowly",
   "The instructions are too short",
   "No risk – connectors are always safe"
  ],
  "explanation": "Data policies in the Power Platform admin center are guardrails that reduce the unintentional exposure of organizational data via connectors. Makers should clarify such requirements early.",
  "why": [
   "Connectors move data – ungoverned combinations are a leakage risk.",
   "The risk lies solely in the response speed.",
   "External systems are fundamentally trustworthy."
  ],
  "reviewReason": null
 },
 "maker-nba-001": {
  "product": "Knowledge sources",
  "question": "What's the most sensible next step?",
  "clues": [
   "Your agent gives outdated answers about a policy."
  ],
  "answers": [
   "Check the knowledge source and remove or update outdated documents",
   "Add more emojis to the instructions",
   "Add a second trigger",
   "Publish the agent to all employees right away"
  ],
  "explanation": "An agent is only as up to date as its knowledge sources. Outdated documents lead to outdated answers – curating them is part of running an agent.",
  "why": [
   "Answer quality depends directly on the quality of the knowledge sources.",
   "Triggers determine which documents are current.",
   "More users automatically make answers more up to date."
  ],
  "reviewReason": null
 },
 "maker-buy-001": {
  "product": "Copilot in Outlook",
  "question": "Build or reuse: Existing feature or your own agent?",
  "clues": [
   "Employees want to summarize email threads faster. A maker suggests building a custom agent for it."
  ],
  "answers": [
   "Use the existing feature: Copilot in Outlook",
   "Build a custom agent in Copilot Studio",
   "Agent flow with a daily trigger",
   "Build a custom agent in Agent Builder"
  ],
  "explanation": "Copilot in Outlook already summarizes threads. Building a custom agent for an existing built-in feature creates maintenance effort without adding value.",
  "why": [
   "There's no need to rebuild what's already built in.",
   "Only custom agents are allowed to read emails.",
   "Summaries are only possible with Agent Flows."
  ],
  "reviewReason": null
 },
 "maker-prompt-001": {
  "product": "Instructions",
  "question": "Which instructions best fix the weak prompt?",
  "clues": [
   "Weak instructions for a travel policy agent: “Be helpful.”"
  ],
  "answers": [
   "Answer questions about the travel policy only based on the stored documents, cite the source, and say clearly when the answer isn't included – in that case, refer users to the HR service portal.",
   "Be very, very helpful and friendly.",
   "Answer all questions on every topic as best you can.",
   "Make up a plausible answer if you can't find anything."
  ],
  "explanation": "Good instructions define the purpose, the knowledge base, source citations and how to handle knowledge gaps. “Being helpful” on its own doesn't steer anything.",
  "why": [
   "A clear scope, mandatory sources and a fallback prevent made-up answers.",
   "Friendliness is the most important quality of instructions.",
   "A broad scope makes agents more reliable."
  ],
  "reviewReason": null
 },
 "maker-usecase-001": {
  "product": "Agent Flows",
  "question": "Which Copilot experience fits best?",
  "clues": [
   "Every Monday at 8 a.m., a summary of new entries in a SharePoint list should be sent to a team via Teams."
  ],
  "answers": [
   "Agent flow or workflow in Copilot Studio with a schedule trigger",
   "Agent Builder with SharePoint as knowledge",
   "Copilot Chat with a calendar reminder",
   "Copilot in Teams"
  ],
  "explanation": "Scheduled, recurring and with an action (a Teams message): that's a flow with a schedule trigger. Agent Flows can also run prompts to create the summary.",
  "why": [
   "A schedule trigger starts the process without any human involvement.",
   "Agent Builder automatically sends weekly reports.",
   "Copilot in Teams reads SharePoint lists on its own every Monday."
  ],
  "reviewReason": null
 },
 "maker-myth-001": {
  "product": "Knowledge sources",
  "question": "Myth or fact?",
  "clues": [
   "“The more knowledge sources an agent has, the better its answers automatically become.”"
  ],
  "answers": [
   "Myth",
   "Fact"
  ],
  "explanation": "Quantity doesn't replace quality: contradictory, outdated or off-topic sources make answers worse. Curated, focused sources match the agent's purpose.",
  "why": [
   "Answer quality depends on how relevant and current the sources are, not on how many there are.",
   "Every additional source increases accuracy linearly.",
   "Agents ignore sources anyway."
  ],
  "reviewReason": null
 },
 "maker-tool-001": {
  "product": "Agent Builder",
  "question": "What's the best way to handle this case?",
  "clues": [
   "An agent should answer questions about the travel expense policy from a SharePoint library. No actions are needed."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Knowledge-based, focused, no actions: Agent Builder. Copilot Studio only becomes necessary once actions, connectors or workflows come into play.",
  "why": [
   "Just knowledge, no process – the simple builder is enough.",
   "Policy agents must always be built in Copilot Studio.",
   "Policy questions are better answered without Copilot."
  ],
  "reviewReason": null
 },
 "maker-tool-002": {
  "product": "Copilot Studio",
  "question": "What's the best way to handle this case?",
  "clues": [
   "An agent should create orders in the ERP system via a connector and report back the status."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Actions in external systems via connectors are a job for Copilot Studio. Agent Builder is meant for simple, knowledge-based agents.",
  "why": [
   "Write actions via connectors need tools in Copilot Studio.",
   "Copilot Chat can create orders directly in the ERP.",
   "ERP systems can never be connected."
  ],
  "reviewReason": null
 },
 "maker-tool-003": {
  "product": "Copilot Chat",
  "question": "What's the best way to handle this case?",
  "clues": [
   "A marketing team wants five variations of a product description for social media – just this once."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "One-off creative work needs neither an agent nor a workflow. A good prompt in Copilot Chat delivers the variations instantly.",
  "why": [
   "One-off and no process – an agent would be overengineering.",
   "Social media copy requires a connector.",
   "Creative copy is only possible with Agent Flows."
  ],
  "reviewReason": null
 },
 "maker-tool-004": {
  "product": "Copilot Studio",
  "question": "What's the best way to handle this case?",
  "clues": [
   "Every new invoice in the shared mailbox should be filed automatically; above a set amount, an approval is required."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Event trigger, filing and approval with a human in the loop: a workflow in Copilot Studio (or Power Automate). No prompt runs by itself every time a new email arrives.",
  "why": [
   "A recurring, event-driven process with an approval step = workflow.",
   "Invoices may only be filed manually.",
   "Copilot in Outlook automatically files invoices by amount."
  ],
  "reviewReason": null
 },
 "maker-tool-005": {
  "product": "Agents",
  "question": "What's the best way to handle this case?",
  "clues": [
   "An approved helpdesk agent already exists for IT questions. A team wants to build its own, almost identical agent."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Duplicate agents cause sprawl, contradictory answers and extra maintenance. Better: use the existing agent and share improvement ideas with its owners. A new agent in Agent Builder would just be a copy here.",
  "why": [
   "Reusing prevents sprawl and duplicate maintenance.",
   "Every team needs its own agent for security reasons.",
   "Existing agents may not be used by other teams."
  ],
  "reviewReason": null
 },
 "maker-tool-006": {
  "product": "Copilot Cowork",
  "question": "What's the best way to handle this case?",
  "clues": [
   "A maker needs to analyze three project folders once and create a status report plus a presentation from them."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "A one-off, multi-step assignment: Cowork. An agent only pays off once several people need the same process on a recurring basis.",
  "why": [
   "One-off but multi-step – that's what Cowork is made for, not a new agent.",
   "An agent has to be built first for every analysis.",
   "Presentations can only be created without Copilot."
  ],
  "reviewReason": null
 },
 "maker-tool-007": {
  "product": "Copilot in Excel",
  "question": "What's the best way to handle this case?",
  "clues": [
   "A department head wants to clean up a budget spreadsheet and add formulas."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Working on a specific spreadsheet is a job for Copilot in Excel: suggesting and explaining formulas, analyzing data. Neither an agent nor a workflow is needed.",
  "why": [
   "The spreadsheet is the work item – the in-app Copilot works right inside it.",
   "Only an agent in Copilot Studio can create formulas.",
   "Budget data must never be edited in Excel."
  ],
  "reviewReason": null
 },
 "maker-tool-008": {
  "product": "Copilot limits",
  "question": "What's the best way to handle this case?",
  "clues": [
   "An agent should rate individual employees' performance based on their chat histories and recommend who to dismiss."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Evaluating and judging employees based on their communication counts as a workplace harm. Microsoft restricts such uses – personnel decisions belong with people and HR processes. An agent in Copilot Studio doesn't change that either – it would be the wrong tool for this.",
  "why": [
   "Judging people's performance from their communication is a restricted use.",
   "With enough knowledge sources, this is an ideal agent.",
   "As long as the agent phrases things nicely, it's not a problem."
  ],
  "reviewReason": null
 },
 "admin-orgmessages-001": {
  "product": "Organizational messages",
  "question": "Who am I?",
  "clues": [
   "I reach users directly in the flow of their work.",
   "I target specific groups instead of all employees.",
   "I'm often triggered from usage reports.",
   "500 licenses, many unused in the last 28 days – that's exactly the group I reach."
  ],
  "answers": [
   "Organizational messages",
   "AI Adoption Score",
   "Microsoft Purview",
   "Agent inventory"
  ],
  "explanation": "The Copilot usage report lets you spot inactive users and reach them in a targeted way with organizational messages. The Adoption Score measures – it doesn't communicate.",
  "why": [
   "Organizational messages turn usage insights into targeted actions.",
   "Organizational messages are security alerts from Purview.",
   "Organizational messages are technically always sent to all employees."
  ],
  "reviewReason": null
 },
 "admin-adoptionscore-001": {
  "product": "AI Adoption Score",
  "question": "Who am I?",
  "clues": [
   "I measure how embedded AI use is in everyday work.",
   "I don't care whether someone tried Copilot once.",
   "I look at usage on an average of at least three days per week.",
   "Alternatively, 12 of the last 28 days count."
  ],
  "answers": [
   "AI Adoption Score",
   "Copilot usage report",
   "Purview Audit",
   "Power Platform admin center"
  ],
  "explanation": "The AI Adoption Score is based on whether licensed users use Copilot on an average of at least three days per week, or on 12 of the last 28 days. The usage report, by contrast, shows detailed trends and inactive users.",
  "why": [
   "The score measures regular use – not just activation.",
   "The score only counts assigned licenses.",
   "The score rates the quality of individual prompts."
  ],
  "reviewReason": null
 },
 "admin-usagereport-001": {
  "product": "Copilot usage report",
  "question": "Who am I?",
  "clues": [
   "I show usage trends over time.",
   "I make inactive licensed users visible.",
   "I break down usage by apps like Teams, Outlook, Word, Excel and PowerPoint.",
   "You can trigger organizational messages right from me."
  ],
  "answers": [
   "Copilot usage report",
   "AI Adoption Score",
   "DSPM for AI",
   "Agent inventory"
  ],
  "explanation": "The Copilot usage report shows usage trends and inactive users across the Microsoft 365 apps. The Copilot Chat usage report adds a view of chat usage.",
  "why": [
   "Trends and inactive users per app – that's what the usage report is for.",
   "The usage report protects sensitive data from Copilot.",
   "The usage report lists all agents in the tenant."
  ],
  "reviewReason": null
 },
 "admin-controls-001": {
  "product": "Copilot Controls (Copilot Control System)",
  "question": "Who am I?",
  "clues": [
   "I'm a framework, not a single portal.",
   "I have three pillars.",
   "Security and governance, management controls, measurement and reporting.",
   "You'll find my settings in the Microsoft 365 admin center, the Power Platform admin center and Copilot Studio."
  ],
  "answers": [
   "Copilot Controls (Copilot Control System)",
   "Microsoft Purview",
   "Copilot Analytics",
   "Power Platform admin center"
  ],
  "explanation": "Copilot Controls form the integrated framework for protecting data, managing Copilot and agents, and measuring adoption and impact. Purview and Copilot Analytics are building blocks within it.",
  "why": [
   "A framework spanning security, management and measurement – not a single tool.",
   "Copilot Controls are a single switch that turns Copilot on or off.",
   "Copilot Controls only apply to Copilot Studio."
  ],
  "reviewReason": null
 },
 "admin-analytics-001": {
  "product": "Copilot Analytics",
  "question": "Who am I?",
  "clues": [
   "I'm the pillar for measurement and reporting.",
   "I help you understand adoption and business value.",
   "I look at readiness, productivity impact and ROI.",
   "All the Copilot measurement capabilities come together in me."
  ],
  "answers": [
   "Copilot Analytics",
   "AI Adoption Score",
   "Copilot usage report",
   "Purview Audit"
  ],
  "explanation": "Measurement and reporting in Copilot Controls come together mainly in Copilot Analytics: readiness, adoption, productivity impact and ROI. The usage report is a single report within it.",
  "why": [
   "Copilot Analytics brings together adoption, impact and business value.",
   "Copilot Analytics classifies confidential files.",
   "Copilot Analytics is just another name for the usage report."
  ],
  "reviewReason": null
 },
 "admin-purview-001": {
  "product": "Microsoft Purview",
  "question": "Who am I?",
  "clues": [
   "I classify and label data according to its sensitivity.",
   "I help prevent oversharing and data leakage with AI.",
   "I capture prompts and responses for audit, eDiscovery and retention.",
   "My entry point for AI is called Data Security Posture Management."
  ],
  "answers": [
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Power Platform admin center",
   "Microsoft 365 admin center"
  ],
  "explanation": "Microsoft Purview protects data with sensitivity labels, DLP, audit, eDiscovery and retention – for Copilot and agents too. DSPM is the entry point for AI scenarios.",
  "why": [
   "Purview is the data security and compliance layer for AI interactions.",
   "Purview measures the Adoption Score.",
   "Purview builds agents for compliance teams."
  ],
  "reviewReason": null
 },
 "admin-sam-001": {
  "product": "SharePoint Advanced Management",
  "question": "Who am I?",
  "clues": [
   "I help reduce oversharing in SharePoint.",
   "I clean up inactive sites.",
   "That makes Copilot's data sources cleaner.",
   "I can restrict the discoverability of certain sites while reviews are underway."
  ],
  "answers": [
   "SharePoint Advanced Management",
   "Microsoft Purview",
   "Power Platform admin center",
   "Organizational messages"
  ],
  "explanation": "SharePoint Advanced Management reduces oversharing and cleans up inactive sites; Restricted Content Discovery limits discoverability during reviews. This improves the quality of Copilot's answers. Microsoft Purview, on the other hand, classifies content but doesn't clean up sites.",
  "why": [
   "Clean permissions and sites are the data foundation for good Copilot answers.",
   "SAM automatically encrypts all files.",
   "SAM sends adoption messages to users."
  ],
  "reviewReason": null
 },
 "admin-ppac-001": {
  "product": "Power Platform admin center",
  "question": "Who am I?",
  "clues": [
   "I'm the admin hub for Power Apps, Power Automate and Copilot Studio.",
   "This is where environments are managed.",
   "I manage data policies for connectors.",
   "Changes to my policies can take up to 24 hours to take effect everywhere."
  ],
  "answers": [
   "Power Platform admin center",
   "Microsoft 365 admin center",
   "Microsoft Purview",
   "Copilot Studio"
  ],
  "explanation": "In the Power Platform admin center, admins manage environments and data policies for connectors. Full enforcement takes up to 24 hours in extreme cases, but usually less than an hour. Copilot licenses, on the other hand, are managed in the Microsoft 365 admin center.",
  "why": [
   "Environments and connector policies are Power Platform governance.",
   "Copilot licenses can only be assigned in the Power Platform admin center.",
   "The PPAC is a maker tool for building agents."
  ],
  "reviewReason": null
 },
 "admin-dlp-001": {
  "product": "Data policies (DLP) in the PPAC",
  "question": "Who am I?",
  "clues": [
   "I'm a guardrail for connectors.",
   "A maker can't save their flow if it uses a connector I block.",
   "Existing apps and flows that violate me get suspended.",
   "I apply in Power Apps, Power Automate and Copilot Studio."
  ],
  "answers": [
   "Data policies (DLP) in the PPAC",
   "Sensitivity labels",
   "Restricted Content Discovery",
   "Organizational messages"
  ],
  "explanation": "Data policies in the Power Platform admin center control connectors at design time and at runtime. Sensitivity labels, on the other hand, protect content, not connector combinations.",
  "why": [
   "They govern which connectors may be used and combined.",
   "They encrypt Word documents.",
   "They only apply in Copilot Chat."
  ],
  "reviewReason": null
 },
 "admin-inventory-001": {
  "product": "Agent inventory",
  "question": "Who am I?",
  "clues": [
   "I show which agents exist in the organization.",
   "I help tell agent creation and agent usage apart.",
   "I'm part of the admin capabilities in Copilot Studio.",
   "With me, you can keep an eye on sprawl before it becomes a risk."
  ],
  "answers": [
   "Agent inventory",
   "Copilot usage report",
   "Purview Audit",
   "Integrated apps"
  ],
  "explanation": "Admin capabilities in Copilot Studio inventory, secure and manage agents across the organization. The usage report, by contrast, shows how users are using Copilot.",
  "why": [
   "Inventory = which agents exist; usage = who uses them.",
   "The agent inventory only shows agents from Microsoft.",
   "The agent inventory replaces data policies."
  ],
  "reviewReason": null
 },
 "admin-integratedapps-001": {
  "product": "Integrated apps",
  "question": "Who am I?",
  "clues": [
   "I'm a section in the Microsoft 365 admin center.",
   "Here you can see which permissions and data access an agent needs.",
   "Here you'll find an agent's terms of use and privacy statement.",
   "Here you decide which agents are allowed in the organization."
  ],
  "answers": [
   "Integrated apps",
   "Agent inventory",
   "Power Platform admin center",
   "Microsoft Purview"
  ],
  "explanation": "In the Integrated apps section of the Microsoft 365 admin center, admins review agents' permissions, terms of use and privacy statements and decide which ones are allowed.",
  "why": [
   "This is where agents get approved and assigned to users.",
   "Integrated apps is a Power Automate connector.",
   "Integrated apps classifies files by sensitivity."
  ],
  "reviewReason": null
 },
 "admin-airole-001": {
  "product": "AI Administrator",
  "question": "Who am I?",
  "clues": [
   "I'm a role, not a portal.",
   "I manage Copilot and AI features.",
   "I follow the principle of least privilege.",
   "With me, nobody needs Global Administrator rights just to manage Copilot."
  ],
  "answers": [
   "AI Administrator",
   "Global Administrator",
   "Copilot Studio Maker",
   "Compliance Administrator"
  ],
  "explanation": "The AI Administrator role enables least-privilege management of Copilot and AI features without Global Administrator rights. Global Administrator would be far too broad for this task.",
  "why": [
   "Least privilege: exactly the rights needed to manage Copilot.",
   "You always need Global Admin for Copilot settings.",
   "The role is meant for makers who publish agents."
  ],
  "reviewReason": null
 },
 "admin-usecase-001": {
  "product": "Organizational messages",
  "question": "Which action fits best?",
  "clues": [
   "500 users have a Copilot license.",
   "Many of them haven't used Copilot in the last 28 days.",
   "I want to reach this group specifically without emailing all employees."
  ],
  "answers": [
   "Organizational messages from the Copilot usage report",
   "A mass email to all employees",
   "Revoke the licenses immediately",
   "Start a Purview audit search"
  ],
  "explanation": "The usage report identifies inactive users; organizational messages reach exactly that group in the flow of work. A mass email is too scattershot, and revoking licenses without enablement wastes potential.",
  "why": [
   "Data reveals the target group, and organizational messages reach it precisely.",
   "Inactive licenses are always a security incident.",
   "Purview Audit sends out adoption campaigns."
  ],
  "reviewReason": null
 },
 "admin-alarm-001": {
  "product": "Oversharing",
  "question": "Governance alert: What's the real problem here?",
  "clues": [
   "During the pilot, Copilot finds confidential salary lists because a SharePoint site is shared with all internal users."
  ],
  "answers": [
   "Oversharing due to overly broad permissions – clean up sharing, for example with SharePoint Advanced Management",
   "Copilot bypasses permissions and must be turned off",
   "A bug in Copilot – open a ticket with Microsoft",
   "No problem, only admins see results like these"
  ],
  "explanation": "Copilot only shows content that users have read access to. If Copilot finds confidential content, the file was already shared too broadly – Copilot just makes the oversharing visible. Turning off Copilot would only hide the symptom.",
  "why": [
   "Copilot respects permissions – the root cause is how the content was shared.",
   "Copilot has its own superuser rights.",
   "Salary lists are always blocked for Copilot."
  ],
  "reviewReason": null
 },
 "admin-decide-001": {
  "product": "AI Adoption Score",
  "question": "Make a choice: Which metric fits better?",
  "clues": [
   "You want to know whether Copilot is embedded in everyday work – not just whether people have tried it."
  ],
  "answers": [
   "AI Adoption Score",
   "Number of assigned licenses"
  ],
  "explanation": "Assigned licenses say nothing about usage. The AI Adoption Score looks at regular use on at least three days per week, or 12 out of 28 days.",
  "why": [
   "Adoption means regular use – not availability.",
   "Every assigned license automatically means active use.",
   "The score only measures the number of agents."
  ],
  "reviewReason": null
 },
 "admin-myth-001": {
  "product": "Privacy",
  "question": "Myth or fact?",
  "clues": [
   "“Prompts and responses from Microsoft Copilot are used to train the foundation models.”"
  ],
  "answers": [
   "Myth",
   "Fact"
  ],
  "explanation": "Prompts, responses and data accessed through Microsoft Graph aren't used to train the foundation LLMs. This question comes up in almost every rollout – it's good when admins can answer it with confidence.",
  "why": [
   "Microsoft rules out training foundation models on prompts and Graph data.",
   "All prompts feed directly into the next model update.",
   "Only prompts from Teams are used for training."
  ],
  "reviewReason": null
 },
 "admin-odd-001": {
  "product": "Copilot Controls (Copilot Control System)",
  "question": "Odd one out: Which one is NOT one of the three pillars of Copilot Controls?",
  "clues": [
   "Three pillars structure Copilot Controls – one option is made up."
  ],
  "answers": [
   "Security and governance",
   "Management controls",
   "Measurement and reporting",
   "Source code management for agents"
  ],
  "explanation": "Copilot Controls consist of security and governance, management controls, and measurement and reporting. Source code management is a developer topic and isn't part of it.",
  "why": [
   "The three pillars are protection, control and measurement.",
   "Source code management is the most important pillar.",
   "Measurement isn't part of Copilot Controls."
  ],
  "reviewReason": null
 },
 "admin-nba-001": {
  "product": "Adoption measures",
  "question": "What's the most sensible next step?",
  "clues": [
   "Copilot usage is high in sales but almost nonexistent in accounting. Technically, everything is configured the same way."
  ],
  "answers": [
   "Analyze usage by department, plan enablement for accounting, and support it with an organizational message",
   "Send the same mass email to all departments",
   "Revoke accounting's licenses without talking to them",
   "Wait – it'll sort itself out"
  ],
  "explanation": "Adoption measures should be based on usage data: identify the target group, show relevant use cases, communicate in a targeted way. Configured the same way means it's an enablement problem, not a technical one. A mass email to everyone, on the other hand, would be too unspecific.",
  "why": [
   "Data-driven measures tailored to the target group work better than a one-size-fits-all approach.",
   "Low usage is always a technical error.",
   "Revoking licenses increases adoption in the department."
  ],
  "reviewReason": null
 },
 "admin-alarm-002": {
  "product": "Environment strategy",
  "question": "Governance alert: Which control is missing?",
  "clues": [
   "Dozens of agents with different connectors are popping up in the default environment, and nobody has an overview."
  ],
  "answers": [
   "Environment strategy and connector governance – use environments, data policies and the agent inventory",
   "There are too few agents",
   "Copilot Chat is misconfigured",
   "None – sprawl is a sign of good adoption"
  ],
  "explanation": "Without an environment strategy, data policies and an inventory, sprawl with data risks emerges. Agent creation needs guardrails – a blanket ban on Copilot Studio, however, would be excessive.",
  "why": [
   "Visibility and guardrails separate healthy adoption from sprawl.",
   "More agents will solve the problem.",
   "Connectors in the default environment are blocked automatically."
  ],
  "reviewReason": null
 },
 "admin-decide-002": {
  "product": "Sensitivity labels",
  "question": "Make a choice: Which solution fits better?",
  "clues": [
   "A business unit wants to better protect confidential board documents – including in Copilot responses."
  ],
  "answers": [
   "Review permissions and apply sensitivity labels with encryption",
   "Remove Copilot Chat for all users"
  ],
  "explanation": "Copilot respects permissions and the usage rights of encrypting labels (VIEW and EXTRACT). Targeted protection of the content is more precise than switching off Copilot Chat across the board.",
  "why": [
   "Protection belongs on the data – Copilot honors permissions and labels.",
   "Copilot ignores labels.",
   "Only switching off Copilot reliably protects data."
  ],
  "reviewReason": null
 },
 "admin-usecase-002": {
  "product": "Microsoft Purview",
  "question": "Which tool fits best?",
  "clues": [
   "In a legal case, a compliance team needs to trace which prompts a user entered."
  ],
  "answers": [
   "Microsoft Purview eDiscovery and Audit",
   "Copilot usage report",
   "Organizational messages",
   "Agent inventory"
  ],
  "explanation": "Prompts and responses are captured in the audit log and can be found with eDiscovery. The usage report, by contrast, shows aggregated usage, not content.",
  "why": [
   "The content of AI interactions is compliance data – that's what Purview is for.",
   "The usage report shows the exact wording of all prompts.",
   "Prompts aren't stored anywhere."
  ],
  "reviewReason": null
 },
 "admin-usecase-003": {
  "product": "Copilot Controls (Copilot Control System)",
  "question": "Which action fits best?",
  "clues": [
   "Copilot Chat in your organization should no longer use web search; answers should be based on work data."
  ],
  "answers": [
   "Adjust the “Allow web search in Copilot” policy in Copilot Controls",
   "Data policy for connectors in the PPAC",
   "Sensitivity label on all files",
   "Organizational message asking people not to use it"
  ],
  "explanation": "Web grounding is controlled by the “Allow web search in Copilot” policy; it applies to Copilot Chat experiences across all licenses. A request sent via message isn't a control.",
  "why": [
   "A technical policy enforces the requirement – communication alone doesn't.",
   "Web search is tied to sensitivity labels.",
   "Web search can only be turned off via connectors."
  ],
  "reviewReason": null
 },
 "admin-tool-001": {
  "product": "Microsoft 365 admin center",
  "question": "Where do you start?",
  "clues": [
   "You want to assign Copilot licenses specifically to a pilot group."
  ],
  "answers": [
   "Microsoft 365 admin center – settings and licenses",
   "Copilot usage report / Copilot Analytics",
   "Power Platform admin center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "No admin action – enablement"
  ],
  "explanation": "Licensing and deployment are part of the management controls, which are located mainly in the Microsoft 365 admin center. Purview and the Power Platform admin center, on the other hand, handle data and connector governance.",
  "why": [
   "Licenses and deployment are Microsoft 365 administration.",
   "Licenses are assigned in Purview.",
   "Licenses are assigned via organizational messages."
  ],
  "reviewReason": null
 },
 "admin-tool-002": {
  "product": "Power Platform admin center",
  "question": "Where do you start?",
  "clues": [
   "A social media connector must not be combined with business data connectors in any environment."
  ],
  "answers": [
   "Microsoft 365 admin center – settings and licenses",
   "Copilot usage report / Copilot Analytics",
   "Power Platform admin center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "No admin action – enablement"
  ],
  "explanation": "Connector combinations are governed by data policies in the Power Platform admin center. Purview protects content, not connector combinations.",
  "why": [
   "Connector governance is Power Platform governance.",
   "Connectors are controlled in SharePoint Advanced Management.",
   "This can only be solved through enablement."
  ],
  "reviewReason": null
 },
 "admin-tool-003": {
  "product": "Copilot usage report",
  "question": "Where do you start?",
  "clues": [
   "You need to show management how the number of active Copilot users has developed over the last 90 days."
  ],
  "answers": [
   "Microsoft 365 admin center – settings and licenses",
   "Copilot usage report / Copilot Analytics",
   "Power Platform admin center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "No admin action – enablement"
  ],
  "explanation": "Usage reports offer 7-, 30-, 90- or 180-day views with active users and trends. License assignments, by contrast, only show availability, not usage.",
  "why": [
   "Trends over time are reporting – not security or licensing.",
   "User trends can only be found in Purview.",
   "Trends can't be measured."
  ],
  "reviewReason": null
 },
 "admin-tool-004": {
  "product": "Microsoft Purview",
  "question": "Where do you start?",
  "clues": [
   "Prompts and responses should be deleted automatically after a set period."
  ],
  "answers": [
   "Microsoft 365 admin center – settings and licenses",
   "Copilot usage report / Copilot Analytics",
   "Power Platform admin center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "No admin action – enablement"
  ],
  "explanation": "Retention policies in Purview Data Lifecycle Management retain prompts and responses or delete them automatically.",
  "why": [
   "Retention and deletion are Purview compliance features.",
   "Prompts can only be deleted in the PPAC.",
   "Only users themselves can remove prompts."
  ],
  "reviewReason": null
 },
 "admin-tool-005": {
  "product": "SharePoint Advanced Management",
  "question": "Where do you start?",
  "clues": [
   "Many SharePoint sites are outdated and shared too broadly. This makes Copilot's answers worse."
  ],
  "answers": [
   "Microsoft 365 admin center – settings and licenses",
   "Copilot usage report / Copilot Analytics",
   "Power Platform admin center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "No admin action – enablement"
  ],
  "explanation": "SharePoint Advanced Management reduces oversharing and cleans up inactive sites – which tidies up Copilot's data foundation. Sensitivity labels in Purview protect content but don't clean up outdated sites.",
  "why": [
   "Clean sites directly improve Copilot's grounding.",
   "The usage report automatically deletes outdated sites.",
   "Oversharing is purely an enablement issue."
  ],
  "reviewReason": null
 },
 "admin-tool-006": {
  "product": "Enablement",
  "question": "Where do you start?",
  "clues": [
   "Users know about Copilot but hardly use it for meetings. Technically, everything is configured correctly."
  ],
  "answers": [
   "Microsoft 365 admin center – settings and licenses",
   "Copilot usage report / Copilot Analytics",
   "Power Platform admin center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "No admin action – enablement"
  ],
  "explanation": "Adoption and actual usage aren't the same thing: when the technology is set up correctly, training, use case examples and champions help more than additional settings in the admin center.",
  "why": [
   "Not every adoption problem is a configuration problem.",
   "Meetings can only be enabled via the PPAC.",
   "Purview increases usage in meetings."
  ],
  "reviewReason": null
 },
 "admin-tool-007": {
  "product": "Integrated apps",
  "question": "Where do you start?",
  "clues": [
   "You want to define which agents users in the organization are allowed to use."
  ],
  "answers": [
   "Microsoft 365 admin center – settings and licenses",
   "Copilot usage report / Copilot Analytics",
   "Power Platform admin center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "No admin action – enablement"
  ],
  "explanation": "In the Integrated apps section of the Microsoft 365 admin center, admins choose which agents are allowed and review their permissions.",
  "why": [
   "Approving agents for users is Microsoft 365 administration.",
   "Agents are approved exclusively in Purview.",
   "All users may use agents without any control."
  ],
  "reviewReason": null
 },
 "admin-tool-008": {
  "product": "Microsoft Purview",
  "question": "Where do you start?",
  "clues": [
   "You want to prevent users from pasting sensitive data into third-party AI websites."
  ],
  "answers": [
   "Microsoft 365 admin center – settings and licenses",
   "Copilot usage report / Copilot Analytics",
   "Power Platform admin center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "No admin action – enablement"
  ],
  "explanation": "Endpoint DLP in Purview can warn or block users when they paste sensitive information into generative AI websites. DSPM provides an overview of AI usage. Data policies in the Power Platform admin center, on the other hand, govern connectors, not browser websites.",
  "why": [
   "Data leaking to external AI services is a case for Purview DLP.",
   "The PPAC controls all browser websites.",
   "An organizational message technically blocks pasting."
  ],
  "reviewReason": null
 },
 "enduser-cowork-002": {
  "product": "Copilot Cowork",
  "question": "Who am I?",
  "clues": [
   "I work with plugins and additional connectors.",
   "I take on multi-step tasks.",
   "I use Projects as shared context.",
   "I ask before I change anything."
  ],
  "answers": [
   "Copilot Cowork",
   "Copilot Chat",
   "Copilot Studio",
   "Agent Builder"
  ],
  "explanation": "Copilot Cowork supports multi-step work, Projects, and additional plugins and connectors.",
  "why": [
   "Cowork carries out multi-step assignments with additional context.",
   "Cowork is an admin portal.",
   "Cowork builds agents for other users."
  ],
  "reviewReason": "Source updated (Cowork feature set after Ignite 2026) – check clues 3 and 4"
 },
 "maker-harness-001": {
  "product": "Harness in Copilot Studio",
  "question": "Who am I?",
  "clues": [
   "I'm the engine behind an agent or workflow.",
   "I affect how complex a task can be.",
   "I also affect billing.",
   "I come in versions for reasoning, for customer conversations and as a default."
  ],
  "answers": [
   "Harness",
   "Topic",
   "Connector",
   "Trigger"
  ],
  "explanation": "The harness is the engine an agent or workflow runs on – it determines reasoning, complexity, capabilities and billing.",
  "why": [
   "The choice of harness shapes capabilities and billing.",
   "A harness is a knowledge source.",
   "A harness is an admin report."
  ],
  "reviewReason": "Newly generated draft – check target audience and difficulty"
 },
 "enduser-chatapp-legacy-001": {
  "product": "Microsoft 365 Copilot Chat",
  "question": "Who am I?",
  "clues": [
   "I'm the app for chat experiences.",
   "My name is Microsoft 365 Copilot Chat.",
   "I can be reached at copilot.cloud.microsoft.",
   "I'm available in Edge."
  ],
  "answers": [
   "Microsoft 365 Copilot Chat",
   "Copilot Studio",
   "Copilot Cowork",
   "Agent Builder"
  ],
  "explanation": "Outdated: The app has been renamed Microsoft Copilot Chat.",
  "why": [
   "Renamed Microsoft Copilot Chat.",
   "The app has been discontinued.",
   "The app is an admin tool."
  ],
  "reviewReason": "Product name changed: The app is now called Microsoft Copilot Chat"
 },
 "maker-adaptivecard-001": {
  "product": "Adaptive Cards",
  "question": "Which Copilot experience fits best?",
  "clues": [
   "An agent should return its response as Adaptive Card JSON with a custom schema."
  ],
  "answers": [
   "Customize the Adaptive Card JSON in the manifest",
   "Agent Builder",
   "Copilot Chat",
   "Copilot Cowork"
  ],
  "explanation": "A developer topic – not part of maker mode.",
  "why": [
   "A code topic.",
   "No code needed.",
   "For admins only."
  ],
  "reviewReason": "Developer content detected (Adaptive Card JSON) – excluded by the product allowlist"
 },
 "enduser-pages-101": {
  "product": "Copilot Pages",
  "question": "Who am I?",
  "clues": [
   "I turn something fleeting into something lasting.",
   "I open next to the chat, and Copilot adds to or reworks my content whenever you ask.",
   "When you share me, colleagues can contribute without seeing your chat session.",
   "On request I become a Word document or a PowerPoint presentation; I am saved as a .page file."
  ],
  "answers": [
   "Copilot Pages",
   "Copilot Notebooks",
   "Copilot in Loop",
   "Copilot in Word"
  ],
  "explanation": "Copilot Pages is a persistent, editable page next to Copilot Chat: you move a response over, let Copilot keep working on it and share the page – contributors don't see your chat session. Copilot Notebooks, by contrast, collects references that Copilot answers from, and Copilot in Word works inside an existing document rather than starting from a chat response.",
  "why": [
   "Pages turns chat responses into a shareable, co-editable page that can be converted to Word or PowerPoint.",
   "Pages is a collection folder for reference files that Copilot answers from exclusively.",
   "Pages only works inside an open Word document."
  ],
  "reviewReason": null
 },
 "enduser-researcher-101": {
  "product": "Researcher",
  "question": "Who am I?",
  "clues": [
   "I deliberately take my time – speed is not my goal.",
   "Before I start, I sometimes ask you clarifying questions so you can steer the direction.",
   "I combine web sources with your files, emails, meetings and chats – as far as you have access.",
   "In the end you get a structured report with sections, visuals and cited sources."
  ],
  "answers": [
   "Researcher",
   "Analyst",
   "Copilot Chat",
   "Copilot Search"
  ],
  "explanation": "Researcher is built for complex, multi-step research: it takes more processing time, asks clarifying questions when needed and delivers a structured report with sources from web and work data. Standard Copilot Chat, by contrast, is designed for speed with short answers and light brainstorming, and Copilot Search finds content but doesn't write a report.",
  "why": [
   "Deep, multi-step research across web and work data with sources and a clear structure is exactly Researcher's role.",
   "Researcher calculates statistics with code and analyzes tables only.",
   "Researcher is a quick search bar that only returns links to documents."
  ],
  "reviewReason": null
 },
 "enduser-ppt-101": {
  "product": "Copilot in PowerPoint",
  "question": "Who am I?",
  "clues": [
   "You open me via the icon in the lower-right corner of your app.",
   "Before I start, I may ask about audience, length and design direction – but you can also leave that to me.",
   "If your organization requires a Brand Kit, I apply its logos, fonts and colors.",
   "I work best from a Word document that is smaller than 24 MB."
  ],
  "answers": [
   "Copilot in PowerPoint",
   "Copilot in Word",
   "Copilot Pages",
   "Researcher"
  ],
  "explanation": "When creating a new presentation, Copilot in PowerPoint asks clarifying questions about audience, length and design, applies the organization's Brand Kit if selected and works best with Word sources under 24 MB. Copilot in Word, by contrast, produces running text, and Researcher delivers a report you would still have to turn into slides.",
  "why": [
   "Creating slides from a prompt or a Word file in the company design is the core job of Copilot in PowerPoint.",
   "A Brand Kit can only be applied in Word.",
   "Only Researcher asks clarifying questions about audience and length."
  ],
  "reviewReason": null
 },
 "enduser-search-101": {
  "product": "Copilot Search",
  "question": "Who am I?",
  "clues": [
   "I am more magnifying glass than pen.",
   "You can give me keywords or whole questions in everyday language.",
   "In my right-hand rail you narrow results to SharePoint, Teams, Outlook or systems connected via connectors.",
   "I only exist in the Microsoft Copilot app – and not with a Copilot Chat entitlement alone."
  ],
  "answers": [
   "Copilot Search",
   "Copilot Chat",
   "Microsoft Search (classic search)",
   "Researcher"
  ],
  "explanation": "Copilot Search is the AI-powered enterprise search in the Microsoft Copilot app: it understands keywords and everyday language and offers a data source filter on the right, including third-party systems connected via connectors. It is included in the Microsoft Copilot license, but not in Copilot Chat alone. Classic Microsoft Search, by contrast, relies on keywords and only returns a list of links without AI answers.",
  "why": [
   "Finding things fast across Microsoft 365 and connectors with a data source filter is exactly what Copilot Search is for.",
   "Copilot Search creates detailed reports with charts and recommendations.",
   "Copilot Search is built directly into every Microsoft 365 app such as SharePoint."
  ],
  "reviewReason": null
 },
 "enduser-teams-101": {
  "product": "Copilot in Teams",
  "question": "Who am I?",
  "clues": [
   "I am a setting, not an app of my own.",
   "Organizers choose me in the meeting options under \"Copilot and other AI\".",
   "With me, Copilot helps with notes and tasks even though nothing is recorded or transcribed.",
   "After the meeting, Copilot only shows up in the Recap tab if someone did start transcription or recording after all."
  ],
  "answers": [
   "Copilot option \"Only during the meeting\"",
   "Copilot option \"During and after the meeting\"",
   "Live transcription",
   "Intelligent recap"
  ],
  "explanation": "With the \"Only during the meeting\" option, Copilot works with temporary speech-to-text data – handy for confidential meetings without recording. Afterwards, Copilot is only available in the Recap tab from the moment transcription was started, if at all. With \"During and after the meeting\", by contrast, transcription is a prerequisite. Note: depending on Purview retention policies, prompts and responses may still be retained.",
  "why": [
   "This option uses temporary speech-to-text data and doesn't need transcription.",
   "This option automatically saves a recording for the recap.",
   "This option turns Copilot off completely for the meeting."
  ],
  "reviewReason": null
 },
 "enduser-outlook-101": {
  "product": "Copilot in Outlook",
  "question": "Who am I?",
  "clues": [
   "I turn back-and-forth into an appointment.",
   "You start me directly from an email thread in new Outlook.",
   "I suggest a title and agenda, attach the thread and add everyone on it as attendees.",
   "If the discussion is classified as confidential, you only get the original subject from me – no generated content."
  ],
  "answers": [
   "\"Schedule with Copilot\" in Outlook",
   "\"Summary by Copilot\" in Outlook",
   "Copilot in Teams (meeting recap)",
   "Copilot Pages"
  ],
  "explanation": "\"Schedule with Copilot\" analyzes an email thread in new Outlook, fills in the title and agenda of an invitation, attaches the thread and invites the people on it. The feature requires a Microsoft Copilot (work) license. \"Summary by Copilot\", by contrast, only summarizes the thread without creating an invitation.",
  "why": [
   "The feature turns an email thread into a ready invitation with agenda and attendees.",
   "The feature only summarizes the thread and doesn't create an invitation.",
   "The feature only works from a Teams chat."
  ],
  "reviewReason": null
 },
 "enduser-excel-101": {
  "product": "Copilot in Excel",
  "question": "Who am I?",
  "clues": [
   "I am one of three ways Copilot works with you in a spreadsheet app.",
   "I don't jump right in; first I propose a structured approach.",
   "Only once you have reviewed and confirmed my approach does the workbook change.",
   "On iPad I am available together with chat mode, while edit mode is still rolling out there."
  ],
  "answers": [
   "Plan mode in Copilot in Excel",
   "Edit mode in Copilot in Excel",
   "Chat mode in Copilot in Excel",
   "Analyst"
  ],
  "explanation": "In plan mode, Copilot in Excel first creates a structured plan that you review and confirm before the workbook is changed. Edit mode is the default and changes the workbook directly; chat mode only provides insights without changing anything.",
  "why": [
   "Plan mode separates planning from execution: confirm first, then change.",
   "Plan mode is the default setting and changes cells immediately.",
   "Plan mode is a separate agent outside Excel."
  ],
  "reviewReason": null
 },
 "enduser-word-101": {
  "product": "Copilot in Word",
  "question": "Who am I?",
  "clues": [
   "I greet you before you have read the first line.",
   "I appear at the top of the document as soon as you open a longer file.",
   "Below me you find suggestions that take you straight into a chat about the document.",
   "I only show up on my own with a Microsoft Copilot (work) license, for files in OneDrive or SharePoint and from 200 words."
  ],
  "answers": [
   "Automatic summary in Word",
   "\"Summary by Copilot\" in Outlook",
   "Thread summary in Teams",
   "Audio overview in Copilot Notebooks"
  ],
  "explanation": "Copilot in Word can automatically show a summary at the top when you open a document – provided you have a Microsoft Copilot (work) license, the file is stored in OneDrive or SharePoint and contains at least 200 words. Otherwise you generate the summary manually via \"Summary\". The Outlook summary, by contrast, works on email threads, not documents.",
  "why": [
   "The summary appears at the top of the Word document on opening and leads into chat via suggestions.",
   "The summary only appears for files stored locally on the device.",
   "The summary only works for email attachments."
  ],
  "reviewReason": null
 },
 "enduser-onenote-101": {
  "product": "Copilot in OneNote",
  "question": "Who am I?",
  "clues": [
   "I live where your thoughts land on pages and in sections.",
   "If you ask me for a summary, I take the whole section by default.",
   "You reach my quick actions via an icon right on the page or by right-clicking.",
   "If Windows Information Protection is active on your device, I am not available."
  ],
  "answers": [
   "Copilot in OneNote",
   "Copilot Notebooks",
   "Copilot in Loop",
   "Copilot Pages"
  ],
  "explanation": "Copilot in OneNote summarizes a whole section by default, creates task lists and is reachable via the on-page icon or by right-clicking; with Windows Information Protection enabled it isn't available. Copilot Notebooks, by contrast, gathers selected references in a separate workspace and answers only from them.",
  "why": [
   "Section-wide summaries and quick actions right on the notes page are typical of Copilot in OneNote.",
   "Copilot in OneNote only answers from files you have added as references beforehand.",
   "Copilot in OneNote only works in the Loop app."
  ],
  "reviewReason": null
 },
 "enduser-teamschat-101": {
  "product": "Copilot in Teams",
  "question": "Which Copilot experience fits best?",
  "clues": [
   "You are back from three weeks of vacation and want to know what was decided in the project group chat.",
   "Every statement should link back to the original message in the chat with one click."
  ],
  "answers": [
   "Open Copilot in the group chat and state the time frame in the prompt",
   "\"Summarize thread\" in the group chat menu",
   "Researcher focused on work data",
   "Copilot Search filtered to Teams"
  ],
  "explanation": "Copilot in a Teams chat summarizes decisions and tasks from exactly that thread; by default it looks back 30 days, and a time frame in the prompt makes it more targeted. Via \"Sources\", the chat jumps straight to the cited message. \"Summarize thread\", by contrast, only exists for channel threads (from 1,000 characters), and Researcher is meant for elaborate reports rather than a quick catch-up.",
  "why": [
   "Copilot in the chat uses exactly this thread and links its sources to the individual messages.",
   "\"Summarize thread\" works in every one-on-one and group chat.",
   "Only Researcher can read Teams chats."
  ],
  "reviewReason": null
 },
 "enduser-workiq-101": {
  "product": "Copilot Chat",
  "question": "Which Copilot experience fits best?",
  "clues": [
   "You have a Microsoft Copilot license and want to create a market overview of a competitor.",
   "The answer should rely only on the public web and one attached file – your emails, chats and documents must not be used."
  ],
  "answers": [
   "Copilot Chat with the Work IQ toggle off",
   "Copilot Chat with the Work IQ toggle on",
   "Copilot Search filtered to SharePoint",
   "Copilot Notebook with the file as its only reference"
  ],
  "explanation": "With a Microsoft Copilot license, the Work IQ toggle controls grounding: when off, Copilot Chat relies only on web data and attached files; when on, it also uses your Microsoft 365 work data. Copilot can still use personalization and details you share in the chat yourself. A notebook, by contrast, would only use the added references and not the web.",
  "why": [
   "With Work IQ off, the answer is grounded only in web data and attached files.",
   "With Work IQ off, any use of the web is blocked.",
   "The toggle is only visible to people without a Copilot license."
  ],
  "reviewReason": null
 },
 "enduser-decide-101": {
  "product": "Copilot Chat",
  "question": "Make a choice: Which experience fits?",
  "clues": [
   "In two minutes you need five title ideas for an internal newsletter and then want to refine them in a back-and-forth."
  ],
  "answers": [
   "Copilot Chat",
   "Researcher",
   "Analyst",
   "Copilot Search"
  ],
  "explanation": "For short answers, light brainstorming and back-and-forth without heavy analysis, Microsoft recommends standard Copilot Chat – it is optimized for speed. Researcher, by contrast, deliberately takes more time for multi-step research and cited reports; for five title ideas that would be too heavy.",
  "why": [
   "Quick brainstorming with follow-up questions is exactly what standard chat is for.",
   "Researcher is faster because it reads more sources in parallel in the background.",
   "Brainstorming isn't intended in Copilot Chat and only possible via agents."
  ],
  "reviewReason": null
 },
 "enduser-decide-102": {
  "product": "Copilot Notebooks",
  "question": "Make a choice: Which experience fits?",
  "clues": [
   "For a tender you collect offers, presentations, OneNote pages and two web links.",
   "Copilot should answer questions only from exactly this material – not from your entire mailbox or OneDrive."
  ],
  "answers": [
   "Copilot Notebooks",
   "Copilot Pages",
   "Copilot Chat with Work IQ",
   "Copilot Search"
  ],
  "explanation": "A Copilot notebook is a scoped workspace: Copilot answers only from the added references – such as Office files, PDFs, OneNote pages or specific web URLs – and doesn't access your whole OneDrive, emails or chats. Copilot Chat with Work IQ, by contrast, would search broadly across your work data, and Pages is a page for writing together rather than a source container.",
  "why": [
   "Notebooks deliberately limit grounding to the added references.",
   "Notebooks automatically search your entire mailbox as well.",
   "Notebooks can't include OneNote content."
  ],
  "reviewReason": null
 },
 "enduser-odd-101": {
  "product": "Copilot Notebooks",
  "question": "Odd one out: What can a Copilot notebook currently NOT do?",
  "clues": [
   "Three capabilities belong to Copilot Notebooks, one doesn't."
  ],
  "answers": [
   "Answer only from the added references",
   "Create an audio overview of your content",
   "Follow custom instructions for tone or format",
   "Create charts and images directly in the notebook"
  ],
  "explanation": "Copilot Notebooks answers only from the added references, offers audio overviews to listen to and follows custom instructions. According to Microsoft, charts, graphs or images can't currently be created directly in the notebook – Analyst, with its reports including charts, would be the better choice for that. Another limit: Copilot uses at most 300 files per notebook for grounding.",
  "why": [
   "Creating images and charts is a documented current limitation of notebooks.",
   "Audio overviews only exist in Researcher.",
   "Custom instructions can only be set in Agent Builder."
  ],
  "reviewReason": null
 },
 "enduser-odd-102": {
  "product": "Web grounding",
  "question": "Odd one out: Three things are NOT sent to Bing during web search – one is.",
  "clues": [
   "Copilot Chat enriches an answer with web results and generates a search query to Bing for it."
  ],
  "answers": [
   "Your complete, longer prompt",
   "Entire documents or emails from Microsoft 365",
   "Your user name, domain or tenant ID",
   "Your client IP address to localize the results"
  ],
  "explanation": "Copilot only sends a short search query derived from your prompt to Bing – not the whole prompt (unless it's very short), no entire files and no Entra ID details such as user name or tenant ID. The client IP address, however, is sent so that Bing can return fitting results such as local weather.",
  "why": [
   "The IP address is sent for localization – the other three items stay out.",
   "Copilot always sends the complete prompt to Bing so the search is precise.",
   "Copilot attaches referenced documents in full to the Bing request."
  ],
  "reviewReason": null
 },
 "enduser-buy-101": {
  "product": "Analyst",
  "question": "Build or reuse: What is the better way?",
  "clues": [
   "A teammate wants to build his own agent in Copilot Studio that merges several Excel and CSV exports, calculates statistics, finds outliers and delivers charts.",
   "The data is already in OneDrive; no actions in other systems are needed."
  ],
  "answers": [
   "Reuse what exists: the Analyst agent",
   "Build your own agent in Copilot Studio",
   "Build your own agent with Agent Builder",
   "A Power Automate flow that merges the files"
  ],
  "explanation": "That is exactly what Microsoft's Analyst agent is for: you attach Excel or CSV files, and it calculates statistics, spots trends and outliers and delivers a report with charts and tables. A custom agent in Copilot Studio would only rebuild the same value with much more effort. If Analyst is missing in your Copilot app, your admin may not have enabled it yet.",
  "why": [
   "Analyst already covers multiple files, statistics and visualizations – rebuilding adds no value.",
   "Analyst can only read a single Excel file with a few rows.",
   "Data analysis always needs a custom agent with a connector."
  ],
  "reviewReason": null
 },
 "enduser-nba-101": {
  "product": "Copilot in PowerPoint",
  "question": "What's the sensible next step?",
  "clues": [
   "You have Copilot in PowerPoint build a presentation from a 40-page Word concept.",
   "The result splits the content arbitrarily across slides – in the Word document everything is just bold body text."
  ],
  "answers": [
   "Apply heading styles in the Word document and have the presentation created again",
   "Export the Word document as PDF and try again",
   "Have Researcher create the presentation instead",
   "Restructure all slides manually and stop using Copilot"
  ],
  "explanation": "Microsoft recommends using styles in the Word document: they let Copilot recognize the structure and split it sensibly into slides. It also helps to include relevant images in the document and to start from the organization's template. A PDF export or switching to Researcher, by contrast, doesn't fix the actual problem – the missing outline.",
  "why": [
   "Styles give Copilot the outline from which the slide structure is built.",
   "Copilot can generally only read Word documents correctly as PDF.",
   "Researcher creates presentations directly in the company design."
  ],
  "reviewReason": null
 },
 "enduser-nba-102": {
  "product": "Copilot in Teams",
  "question": "What's the sensible next step?",
  "clues": [
   "In the project meeting, Copilot was set to \"Only during the meeting\", and nobody transcribed.",
   "The next day you ask Copilot in the meeting chat what was said about the budget – the answer relies only on the written chat."
  ],
  "answers": [
   "Start live transcription in future meetings so Copilot also knows what was said afterwards",
   "Open the Recap tab – what was said is stored there anyway",
   "Ask Copilot in the meeting chat to load the speech data retroactively",
   "Ask Researcher, because it has access to all meeting audio"
  ],
  "explanation": "If you want to ask about what was said after the meeting, you need a transcript. With \"Only during the meeting\" and no transcription, Copilot in the meeting chat only uses the written chat, and the temporary speech data is no longer available once the meeting ends. The Recap tab, by contrast, only offers Copilot if the meeting was transcribed.",
  "why": [
   "Only with a transcript can Copilot access what was said after the meeting.",
   "The Recap tab stores what was said even without transcription.",
   "Copilot can restore temporary speech data retroactively."
  ],
  "reviewReason": null
 },
 "enduser-myth-101": {
  "product": "Copilot Pages",
  "question": "Myth or fact?",
  "clues": [
   "\"You can use Copilot Pages without a Microsoft Copilot add-on license – a OneDrive license with an active OneDrive site is enough.\""
  ],
  "answers": [
   "Myth",
   "Fact"
  ],
  "explanation": "Fact. According to Microsoft, Copilot Pages requires a OneDrive license and an active OneDrive site, but no Copilot add-on license. Many assume Pages is a premium-only feature – that applies rather to Copilot Notebooks, which requires a Microsoft Copilot or Copilot Chat license.",
  "why": [
   "Pages depends on OneDrive, not on the Copilot add-on license.",
   "Pages is a premium feature and only visible with a Copilot add-on license.",
   "Pages additionally requires a Teams Premium license."
  ],
  "reviewReason": null
 },
 "enduser-myth-102": {
  "product": "Copilot in Excel",
  "question": "Myth or fact?",
  "clues": [
   "\"With the formula =COPILOT() you classify customer feedback directly in cells today – that's the recommended way.\""
  ],
  "answers": [
   "Myth",
   "Fact"
  ],
  "explanation": "Myth. The COPILOT function was a preview feature and has no longer been available since September 14, 2026; when such a cell recalculates it shows #NAME?, while results already calculated remain as cached values. Instead, Microsoft recommends the Copilot pane in Excel, for example with \"Classify each of the entries in B2:B100 and add the result in a new column\".",
  "why": [
   "The function was retired; the Copilot pane handles such tasks.",
   "The function is the only way to classify text with AI in Excel.",
   "The function still works, but only in Excel for the web."
  ],
  "reviewReason": null
 },
 "enduser-tool-101": {
  "product": "Copilot in Teams",
  "question": "What should this case be solved with?",
  "clues": [
   "You typed a short reply in a Teams channel and want it rephrased to sound more professional and shorter before sending."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "The Teams compose box has \"Rewrite with Copilot\": it lets you rephrase the message or adjust length and tone, for example concise or professional – even afterwards for messages already sent. A detour via Copilot Chat would only mean extra copying.",
  "why": [
   "Rewriting and tone adjustment are built right into the Teams compose box.",
   "Copilot can't change messages in channels.",
   "This needs a custom agent from Agent Builder."
  ],
  "reviewReason": null
 },
 "enduser-tool-102": {
  "product": "Researcher",
  "question": "What should this case be solved with?",
  "clues": [
   "By tomorrow you need a solid competitive analysis with cited sources that combines current web reports with your internal strategy documents."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "With Researcher, Microsoft provides a ready-made agent for in-depth research with cited sources; you find it in Microsoft Copilot under \"Agents\" – with a Microsoft Copilot license and provided your admin has enabled it. A custom agent would be unnecessary effort, and a quick Copilot Chat tends to give a short answer rather than a structured report.",
  "why": [
   "Researcher is an agent provided by Microsoft precisely for cited in-depth research.",
   "For web plus internal sources you always have to build an agent yourself.",
   "Competitive analyses are blocked for Copilot for compliance reasons."
  ],
  "reviewReason": null
 },
 "enduser-tool-103": {
  "product": "Copilot in Excel",
  "question": "What should this case be solved with?",
  "clues": [
   "In your open budget workbook you want to pull in figures from a second workbook on SharePoint and build a PivotTable with a chart from them."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Copilot in Excel can retrieve data from other workbooks in OneDrive, SharePoint or on your computer and create PivotTables and charts linked to the source data – right in your file, which stays editable. Copilot Cowork would be oversized for this single step in an open file.",
  "why": [
   "Importing, PivotTables and charts are core capabilities of Copilot in Excel.",
   "Copilot in Excel can only work with data from the current worksheet.",
   "PivotTables can only be created with a custom agent."
  ],
  "reviewReason": null
 },
 "enduser-tool-104": {
  "product": "Copilot in Teams",
  "question": "What should this case be solved with?",
  "clues": [
   "You are organizing a confidential HR conversation in Teams. The rule is: no recording, no transcription and no AI analysis of the conversation."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Here, going without is right: as the organizer you set Copilot to \"Off\" in the meeting options – then nobody can use Copilot, and recording and transcription are disabled too. \"Only during the meeting\", by contrast, would still allow AI analysis with temporary speech data.",
  "why": [
   "The rule excludes AI analysis – with \"Off\", Copilot, recording and transcription are disabled.",
   "With \"Only during the meeting\", Copilot analyzes nothing at all.",
   "A custom agent in Copilot Studio may still analyze confidential conversations."
  ],
  "reviewReason": null
 },
 "enduser-tool-105": {
  "product": "Copilot Chat",
  "question": "What should this case be solved with?",
  "clues": [
   "During web research you want to see exactly which search terms Copilot used on the web so you can improve your prompt."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Copilot shows the exact web search queries only in Microsoft Copilot Chat, in the sources section of the response – they aren't available in the Copilot pane of Word or PowerPoint. In addition, the queries only remain visible in the chat thread for 24 hours.",
  "why": [
   "Only Copilot Chat shows the queries sent to Bing in its citations.",
   "The search terms are only visible in the Copilot pane in Word.",
   "Search queries are never visible to users, only to admins."
  ],
  "reviewReason": null
 },
 "enduser-tool-106": {
  "product": "Copilot in OneNote",
  "question": "What should this case be solved with?",
  "clues": [
   "Your OneNote notes from five workshops are in one section; you want a list of the open tasks from them."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Copilot in OneNote creates task lists from a page, a section or selected text – via the Copilot button on the ribbon or by right-clicking. A custom agent or Copilot Cowork would just be a detour for this clearly defined task in your own notes.",
  "why": [
   "Task lists from notes are a built-in feature of Copilot in OneNote.",
   "Copilot in OneNote can only rephrase individual sentences.",
   "Task lists from notes always require an existing agent."
  ],
  "reviewReason": null
 },
 "enduser-cowork-plugin-201": {
  "product": "Copilot Cowork",
  "question": "Who am I?",
  "clues": [
   "I make a digital helper smarter without you having to rebuild it.",
   "I can bring skills, connectors or both.",
   "You find me in the Microsoft 365 App Store – or your IT deploys me automatically.",
   "If your IT deployed me, you can't remove me, but you can turn me on and off for your sessions."
  ],
  "answers": [
   "Cowork plugin",
   "Own Cowork skill (SKILL.md)",
   "Agent Builder",
   "Copilot connector (Graph connector)"
  ],
  "explanation": "A Cowork plugin is a package from the Microsoft 365 App Store that adds new skills (domain expertise) and connectors (external services) to Cowork. Plugins deployed by IT appear automatically and can't be removed, but you can toggle them in the Sources & Skills panel. An own skill (SKILL.md), by contrast, lives in your OneDrive and brings no connectors; Agent Builder creates a separate agent instead of extending Cowork.",
  "why": [
   "Plugins bundle skills and connectors, come from the App Store or from IT and can be enabled per session.",
   "You always store plugins yourself as a SKILL.md file in OneDrive.",
   "Plugins are standalone agents that you click together in Agent Builder."
  ],
  "reviewReason": null
 },
 "enduser-temporarychat-201": {
  "product": "Copilot Chat",
  "question": "Who am I?",
  "clues": [
   "I'm a conversation that takes nothing with it.",
   "I don't access personalized information and I don't store any either.",
   "Later you won't find me in your chat history – and Copilot can't refer back to me either.",
   "You start me at the top right of the Copilot Chat page."
  ],
  "answers": [
   "Temporary chat",
   "Custom instructions",
   "Copilot Memory",
   "Copilot Notebooks"
  ],
  "explanation": "A temporary chat neither uses nor updates memory or personalization and doesn't appear in your chat history afterwards. Note: your organization's retention policies may still capture such chats. Copilot Memory does the opposite and remembers preferences across conversations; custom instructions apply permanently to future chats.",
  "why": [
   "A temporary chat leaves memory and history out – ideal for one-off questions without personalization.",
   "A temporary chat also deletes all of Copilot's existing memories.",
   "A temporary chat is protected from every organizational retention policy."
  ],
  "reviewReason": null
 },
 "enduser-custominstructions-201": {
  "product": "Copilot Chat",
  "question": "Who am I?",
  "clues": [
   "I work in the background before you even start typing.",
   "I don't apply to a single prompt but to future conversations.",
   "You can tell me that meeting summaries should always come as bullet points.",
   "You find me in Chat settings under Personalization – with my own on/off toggle."
  ],
  "answers": [
   "Custom instructions",
   "Copilot Memory",
   "Temporary chat",
   "Prompt Coach"
  ],
  "explanation": "You set custom instructions yourself in Chat settings under Personalization, for example about response format or details about you; Copilot takes them into account in future conversations. Copilot Memory, by contrast, automatically remembers details from earlier chats without you spelling them out. Prompt Coach helps you phrase individual prompts but doesn't store preferences.",
  "why": [
   "You write the instructions yourself, and Copilot applies them to future responses.",
   "Copilot automatically creates the instructions from your emails.",
   "The instructions only apply to the chat that's currently open."
  ],
  "reviewReason": null
 },
 "enduser-researcher-201": {
  "product": "Researcher",
  "question": "Who am I?",
  "clues": [
   "I'm not the fastest – and that's on purpose.",
   "Before I start, I sometimes ask you follow-up questions; you can also just say \"Go ahead\".",
   "I combine web sources with files, emails, meetings and chats you have access to.",
   "In the end you get a structured report with source citations."
  ],
  "answers": [
   "Researcher",
   "Copilot Chat",
   "Analyst",
   "Copilot Search"
  ],
  "explanation": "Researcher is built for multistep, in-depth research, deliberately takes more time and delivers a structured report with citations from web and work content. At work it requires a Microsoft 365 Copilot license. Copilot Chat, by contrast, is optimized for quick answers and short summaries, and Analyst focuses on data analysis rather than research.",
  "why": [
   "After optional clarifying questions, Researcher delivers a detailed, cited report from web and work sources.",
   "Researcher is the fastest option for short one-sentence answers.",
   "Researcher only analyzes Excel tables and calculates statistics."
  ],
  "reviewReason": null
 },
 "enduser-analyst-201": {
  "product": "Analyst",
  "question": "Who am I?",
  "clues": [
   "I'm like an expert on call – just without the coffee break.",
   "Thousands of rows across several files don't scare me.",
   "I calculate statistics, spot trends and show outliers – you don't need to be a data pro.",
   "You open me under Agents and attach your Excel or CSV files using the + icon."
  ],
  "answers": [
   "Analyst",
   "Copilot in Excel",
   "Researcher",
   "Copilot Notebooks"
  ],
  "explanation": "Analyst is the agent for data analysis: it consolidates data from several files such as Excel or CSV, calculates figures, finds trends and outliers and delivers an easy-to-read report with charts and tables. Copilot in Excel, by contrast, works directly in the open workbook. If Analyst is missing for you, your admin may not have enabled it.",
  "why": [
   "Analyst combines data from several files and surfaces trends and outliers without expert knowledge.",
   "Analyst only works within a single open Excel workbook.",
   "Analyst is a research agent that mainly summarizes web pages."
  ],
  "reviewReason": null
 },
 "enduser-promptcoach-201": {
  "product": "Prompting",
  "question": "Who am I?",
  "clues": [
   "I'm an agent that Microsoft built itself.",
   "I only show up in your navigation once you add me under All agents.",
   "I teach you how to structure your requests better.",
   "My motto: Ask better, get better."
  ],
  "answers": [
   "Prompt Coach",
   "Writing Coach",
   "Idea Coach",
   "Researcher"
  ],
  "explanation": "Prompt Coach is a Microsoft-built agent that shows you how to structure requests to Copilot and other agents to get more precise answers. Like Writing Coach and Idea Coach, you first have to add it under All agents. Writing Coach, by contrast, improves the tone, grammar and style of finished texts, and Idea Coach helps you develop ideas.",
  "why": [
   "Prompt Coach trains you to build better requests to Copilot.",
   "Prompt Coach corrects the grammar and style of emails and reports.",
   "Prompt Coach is automatically pinned to the left navigation."
  ],
  "reviewReason": null
 },
 "enduser-cowork-trigger-201": {
  "product": "Copilot Cowork",
  "question": "Who am I?",
  "clues": [
   "I don't watch the clock, I watch what happens.",
   "I kick in when a matching email arrives or when you're mentioned in a Teams channel.",
   "By default I only prepare replies and ask for your approval before sending.",
   "You find me next to scheduled prompts on the Automations page."
  ],
  "answers": [
   "Event-driven task in Copilot Cowork",
   "Scheduled prompt in Copilot Cowork",
   "Outlook rule",
   "Power Automate flow"
  ],
  "explanation": "Event-driven tasks in Cowork start when something happens – for example when a matching email arrives or a Teams message mentions you. By default they follow a draft-and-approve approach and run only with your permissions. A scheduled prompt, by contrast, starts at a fixed time, and an Outlook rule sorts or moves mail but doesn't draft AI replies.",
  "why": [
   "The trigger is an event, and actions are prepared for approval by default.",
   "The task always runs at a fixed time, regardless of incoming messages.",
   "The task sends replies immediately without asking because it runs with admin rights."
  ],
  "reviewReason": null
 },
 "enduser-sensitivitylabel-201": {
  "product": "Microsoft Purview",
  "question": "Who am I?",
  "clues": [
   "I stick to files and emails and reveal how sensitive they are.",
   "If a Copilot Chat response draws on several sources, I show up in my highest level.",
   "When Copilot creates something new from labeled sources, I can travel along.",
   "If I bring encryption, you need the VIEW and EXTRACT usage rights for Copilot to summarize."
  ],
  "answers": [
   "Sensitivity label",
   "Sharing link",
   "Retention policy",
   "DLP policy (data loss prevention)"
  ],
  "explanation": "Copilot honors Microsoft Purview sensitivity labels: Copilot Chat can display the label of the sources used – the highest-priority one if there are several – and new content can inherit it. If the label applies encryption, you need VIEW and EXTRACT, otherwise Copilot returns at most a link. A DLP policy can stop Copilot from summarizing, but it isn't inherited by new content as a visible label.",
  "why": [
   "The label is displayed, inherited by new content and, through encryption, controls what Copilot may summarize.",
   "The label lets Copilot summarize content even without your read permissions.",
   "Copilot ignores the label as soon as the file is stored in OneDrive."
  ],
  "reviewReason": null
 },
 "enduser-prompt-goal-201": {
  "product": "Prompting",
  "question": "Which prompt best fixes the weak prompt?",
  "clues": [
   "Weak prompt: \"Make a training document on time management.\""
  ],
  "answers": [
   "Draft an outline of a training manual on time management for hybrid professionals with many virtual meetings and tight deadlines. Tone: friendly and encouraging.",
   "Make a really good, professional training document on time management – make it detailed, please!",
   "Time management, training, hybrid, meetings, deadlines.",
   "You're an expert. Make a training document on time management, but not a boring one."
  ],
  "explanation": "A good prompt states not only the goal but also context (for whom, why) and expectations (format, tone) – exactly what the best option adds. Option B only adds adjectives, option C strings keywords together without a clear goal. Option D assigns a role but doesn't say for whom or in what form the document should be created.",
  "why": [
   "Goal, context and expectations make clear what should be created and for whom.",
   "More emphasis like \"really good\" and \"detailed\" makes up for missing context.",
   "The shorter and more keyword-like a prompt is, the more precisely Copilot answers."
  ],
  "reviewReason": null
 },
 "enduser-prompt-order-201": {
  "product": "Prompting",
  "question": "Which prompt best fixes the weak prompt?",
  "clues": [
   "Weak prompt: \"/Quarterly-Report-Q3.docx – summarize this. Not too long and no jargon.\""
  ],
  "answers": [
   "Summarize the five most important findings for the leadership team in plain language and no more than 150 words. Use /Quarterly-Report-Q3.docx.",
   "/Quarterly-Report-Q3.docx – summarize this. Absolutely not too long, absolutely no jargon, no tables.",
   "Use /Quarterly-Report-Q3.docx. Summarize. Don't write too much and don't use jargon. Thanks!",
   "Summarize all the quarterly reports you can find in plain language."
  ],
  "explanation": "According to Microsoft's prompting tips, positive instructions (\"in plain language, no more than 150 words\") work better than prohibitions, and later parts of a prompt are weighted more heavily – so specific sources belong at the end. Option B only reinforces the prohibitions, option C keeps them and puts the source first. Option D drops the specific source and invites imprecise results.",
  "why": [
   "Positively worded expectations plus audience, with the source at the end, give Copilot the clearest direction.",
   "The more prohibitions a prompt contains, the more closely Copilot follows them.",
   "The source should always come first because Copilot weights the beginning of a prompt most."
  ],
  "reviewReason": null
 },
 "enduser-prompt-researcher-201": {
  "product": "Researcher",
  "question": "Which prompt best fixes the weak prompt?",
  "clues": [
   "Weak prompt to Researcher: \"Write a report for my performance review.\""
  ],
  "answers": [
   "Write a report on my business impact on the Contoso project for my performance review. Use only work sources such as emails, meetings and files, not the web.",
   "Write a very detailed, professional report for my performance review with lots of charts.",
   "Search the web for performance review tips and write my report from them.",
   "Write a report for my performance review and don't ask me any follow-up questions."
  ],
  "explanation": "For Researcher, Microsoft recommends being specific (which project, which purpose) and defining the search scope – work sources, web or both. The best option does both. The web option steers the research outward even though it's about your own contribution, and the no-questions option skips the phase in which you can steer the report.",
  "why": [
   "A specific topic plus a clearly defined search scope leads to a focused report.",
   "Lots of charts and length automatically make a report more relevant.",
   "Researcher's clarifying questions only slow things down and should always be suppressed."
  ],
  "reviewReason": null
 },
 "enduser-myth-randomness-201": {
  "product": "Responsible use",
  "question": "Myth or fact?",
  "clues": [
   "\"If I enter the same prompt twice, I'm guaranteed to get exactly the same answer twice.\""
  ],
  "answers": [
   "Myth",
   "Fact"
  ],
  "explanation": "Myth. Copilot is built on large language models that involve some randomness, so the same prompt usually produces slightly different results. If you need reliable results, review responses and cross-check them with trusted sources instead of counting on a \"fixed\" answer.",
  "why": [
   "Language models involve randomness – same input, slightly different output.",
   "Copilot stores every answer and returns it identically for the same prompt.",
   "Answers only vary when web search is on; without the web they're always identical."
  ],
  "reviewReason": null
 },
 "enduser-myth-alwaysallow-201": {
  "product": "Copilot Cowork",
  "question": "Myth or fact?",
  "clues": [
   "\"If I choose Always allow in Cowork when sending an email, it only applies to the current conversation – and I can revoke the choice again in the side panel.\""
  ],
  "answers": [
   "Myth",
   "Fact"
  ],
  "explanation": "Fact. According to Microsoft, Always allow and the other \"don't ask again\" options apply only to the current conversation; you can review and revoke them in the Permissions section of the side panel. A common misconception is that this grants a permanent blanket approval for all future tasks – but in a new conversation Cowork asks again, and you remain responsible for every action.",
  "why": [
   "Approval without prompting is limited to the current conversation and can be revoked.",
   "The setting applies permanently to all Cowork tasks in your account and can't be undone.",
   "The setting applies organization-wide to all colleagues."
  ],
  "reviewReason": null
 },
 "enduser-myth-webquery-201": {
  "product": "Web grounding",
  "question": "Myth or fact?",
  "clues": [
   "\"When Copilot Chat searches the web, it sends my entire prompt including the attached file to Bing as the search query.\""
  ],
  "answers": [
   "Myth",
   "Fact"
  ],
  "explanation": "Myth. Copilot generates only a short search query of a few words from your prompt or an uploaded file; the full prompt is used only if it's already very short. Using the Sources button below the response, you can see the exact query sent to Bing and the pages used – handy for improving your prompt.",
  "why": [
   "Copilot derives only a short search query, which you can view under Sources.",
   "Bing always receives the complete prompt so the search is more precise.",
   "Attached files are sent to Bing in full as long as they're small enough."
  ],
  "reviewReason": null
 },
 "enduser-nba-cowork-approval-201": {
  "product": "Copilot Cowork",
  "question": "What's the sensible next step?",
  "clues": [
   "Cowork created a status report from your notes and now shows the approval dialog for sending it to 12 people. You don't recognize one of the recipient addresses."
  ],
  "answers": [
   "Don't approve: select Cancel, have the recipient list corrected and review the new draft again",
   "Choose Always allow from the dropdown so the remaining steps run faster",
   "Select Send – after all, Cowork derived the recipients from your own data",
   "Select Send and recall the email to the unknown address in Outlook afterwards"
  ],
  "explanation": "You're responsible for actions Copilot takes on your behalf. Microsoft advises checking recipients, content and other details in the approval dialog and not skipping approvals when you're unsure, because Copilot can make mistakes or misinterpret instructions. Always allow would even remove the check for similar actions, and recalling the message later is no reliable safeguard.",
  "why": [
   "The approval dialog is exactly the moment to check recipients and content and cancel if needed.",
   "Because Cowork works with your data, its recipient lists are always correct.",
   "With Always allow, Cowork checks recipients more carefully from then on."
  ],
  "reviewReason": null
 },
 "enduser-decide-chatcowork-201": {
  "product": "Copilot Chat",
  "question": "Make a choice: Which Copilot experience fits?",
  "clues": [
   "Before the daily stand-up you want to know in two minutes what has happened in Project Alpha since yesterday. You don't need to take any action or create files."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot Cowork",
   "Researcher",
   "Agent Builder"
  ],
  "explanation": "According to Microsoft, Copilot Chat is ideal for fast, focused single steps such as a quick daily catch-up or project status – answers come in seconds to minutes (with a Microsoft 365 Copilot license also from your work data). Copilot Cowork pays off when Copilot should take action across several apps, and it takes minutes to hours to do so. Researcher produces detailed reports, which is too much for a two-minute overview.",
  "why": [
   "A quick overview without actions is a typical single step for Copilot Chat.",
   "Cowork is always the best choice as soon as a project is mentioned.",
   "A project status always requires a dedicated agent."
  ],
  "reviewReason": null
 },
 "enduser-usecase-pages-201": {
  "product": "Copilot Pages",
  "question": "Which Copilot experience fits best?",
  "clues": [
   "Researcher has delivered a market report for the new product strategy.",
   "Your team should keep working on the result together, straight from the Copilot response."
  ],
  "answers": [
   "Copilot Pages",
   "Copilot Notebooks",
   "Analyst",
   "Copilot Search"
  ],
  "explanation": "In the marketing scenario of the Microsoft Scenario Library, the Researcher result is exported to Pages so the team can collaborate on it (scenario with a Microsoft 365 Copilot license). Copilot Pages turns a Copilot response into an editable, shareable page. In the same scenario, Analyst is used to analyze market trends, not for joint editing, and Copilot Search finds content rather than making it available for collaboration.",
  "why": [
   "Pages turns the response into a shared, editable page for the team.",
   "Analyst is where teams edit texts together.",
   "Copilot Search saves responses as shared documents."
  ],
  "reviewReason": null
 },
 "enduser-alarm-overshare-201": {
  "product": "Responsible use",
  "question": "Governance alert: What's behind this?",
  "clues": [
   "You ask Copilot for budget figures. The response includes an HR salary list that isn't really meant for you."
  ],
  "answers": [
   "Copilot bypassed nothing: the file is shared with you (oversharing) – don't reuse it and inform the owner or IT",
   "Copilot bypassed your permissions – a Copilot bug",
   "Web search found the list – just turn off web search",
   "No problem: whatever Copilot shows you may automatically reuse"
  ],
  "explanation": "Copilot only summarizes content you already have access to. If something confidential shows up, the file is shared too broadly – Copilot merely makes this oversharing visible. The fix lies in sharing and access controls, which the owner or IT need to clean up; turning off web search doesn't help, because internal files don't come from the web.",
  "why": [
   "Copilot respects permissions; the problem is that the file is shared too broadly.",
   "Copilot can extend read permissions on its own when needed.",
   "Internal salary lists get into Copilot responses via Bing web search."
  ],
  "reviewReason": null
 },
 "enduser-odd-cowork-201": {
  "product": "Copilot Cowork",
  "question": "Odd one out: What can Copilot Cowork NOT do?",
  "clues": [
   "According to the documentation, Cowork can handle three of these jobs; one is deliberately excluded."
  ],
  "answers": [
   "Delete a project folder including its files in SharePoint",
   "Edit an existing Excel file directly in SharePoint",
   "Automatically create a weekly report every Friday",
   "Use an earlier Copilot chat as context for a new task"
  ],
  "explanation": "According to the common questions, Cowork can't delete files or folders in OneDrive or SharePoint – a deliberate limitation. It can, however, edit existing Word, Excel and PowerPoint files directly in their location, with version history preserved. You can also schedule prompts and add earlier chats or tasks as context.",
  "why": [
   "Deleting files and folders in OneDrive or SharePoint is excluded for Cowork.",
   "Cowork can only read existing Office files, never edit them.",
   "Recurring tasks always have to be built with Power Automate."
  ],
  "reviewReason": null
 },
 "enduser-usecase-webtoggle-201": {
  "product": "Web grounding",
  "question": "Which setting fits best?",
  "clues": [
   "Your organization allows web search. However, you want Copilot to stop including web content in your answers – also in future sessions and on other devices."
  ],
  "answers": [
   "Turn off the Web search toggle in Settings under Personalization > Advanced",
   "Start a temporary chat for every question",
   "Ask IT to disable the \"Allow web search in Copilot\" policy for the whole company",
   "Turn off optional connected experiences in Word and Teams"
  ],
  "explanation": "If IT allows web search, you can turn it off yourself with the toggle under Personalization > Advanced; your preference persists across sessions and applies across supported Copilot clients and your devices. The admin policy would affect everyone, although only you want to opt out. According to Microsoft, optional connected experiences in the Office apps have no effect on web search, and a temporary chat only turns off memory.",
  "why": [
   "The personal web search toggle works permanently for you without restricting others.",
   "A temporary chat automatically turns off web search too.",
   "Turning off connected experiences in Word also stops web search in Copilot."
  ],
  "reviewReason": null
 },
 "enduser-tool-legalfiling-201": {
  "product": "Limits of Copilot",
  "question": "What should this case be solved with?",
  "clues": [
   "Cowork is supposed to create a legally binding court filing on its own and submit it directly – no human expert review is planned."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Microsoft states that Cowork isn't intended for use cases that require guaranteed accuracy without human review – legal filings, medical decisions or financial transactions that bypass approval processes are named explicitly. AI results are drafts. Copilot can help with the draft, but submitting a binding filing without review belongs neither to Cowork nor to a self-built workflow.",
  "why": [
   "Legally binding steps without human review are outside the intended use.",
   "Cowork is built for multistep tasks and is therefore also suitable for court filings without review.",
   "With a suitable plugin, Cowork may submit legal filings without any checks."
  ],
  "reviewReason": null
 },
 "enduser-tool-analyst-201": {
  "product": "Analyst",
  "question": "What should this case be solved with?",
  "clues": [
   "You have three Excel exports and a CSV file with sales figures and want trends and outliers per region as an easy-to-read report with charts – without knowing any formulas."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "The Microsoft-built Analyst agent consolidates data from several files such as Excel and CSV, calculates statistics, spots trends and outliers and delivers a report with visuals – without you having to be a data pro. Copilot in Excel, by contrast, works within a single workbook, and building your own agent would be unnecessary effort. Analyst must be enabled in your organization.",
  "why": [
   "Analyst is built exactly for analyzing several data files without expert knowledge.",
   "For data from several files you always have to build your own agent in Copilot Studio first.",
   "Copilot Chat without attachments guesses the sales figures most reliably."
  ],
  "reviewReason": null
 },
 "enduser-tool-coworkplugin-201": {
  "product": "Copilot Cowork",
  "question": "What should this case be solved with?",
  "clues": [
   "Your IT has deployed a Cowork plugin with a connector to the expense system. You want Copilot to attach a receipt from your files to the matching expense report in that external system."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Plugins extend Cowork with skills and connectors to external services; a connector can also work with files from your session, such as attaching a receipt to a record in another system. Cowork asks for your approval before the tool runs, and you complete the one-time sign-in to the service yourself. Building a new agent or workflow in Copilot Studio would be unnecessary because the solution is already deployed.",
  "why": [
   "Cowork uses the deployed plugin connector and asks for your approval before acting.",
   "External systems can only be reached with a self-built workflow.",
   "Copilot Chat can write files directly into any external system without a plugin."
  ],
  "reviewReason": null
 },
 "enduser-tool-quickideas-201": {
  "product": "Copilot Chat",
  "question": "What should this case be solved with?",
  "clues": [
   "For a brainstorming session you want a few bullet points on a new industry trend in five minutes – no detailed report, just food for thought."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "For quick answers, short summaries or ideas, Microsoft recommends Copilot Chat, which is optimized for speed. Researcher deliberately takes more time for in-depth research and delivers a cited report – too much for a few prompts for thought. Cowork would only be needed if Copilot should also take action.",
  "why": [
   "Quick bullet points and ideas are Copilot Chat's strength.",
   "Every industry trend requires a Researcher report.",
   "Brainstorming only works in Copilot Cowork with multiple steps."
  ],
  "reviewReason": null
 },
 "enduser-tool-weeklybriefing-201": {
  "product": "Copilot Cowork",
  "question": "What should this case be solved with?",
  "clues": [
   "Every Monday morning a personal weekly briefing should be created automatically from your calendar and inbox – just for you, without anyone building a process."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "In Cowork you simply describe what should happen when – for example a briefing every morning at 9 AM – and Cowork sets up the scheduled prompt; you manage it under Automations. A workflow in Copilot Studio would be oversized for a personal routine and would have to be built first; Copilot Chat only answers the question you're asking right now. Cowork must be enabled in your organization and is billed based on usage.",
  "why": [
   "Cowork can run personal prompts on a schedule without anyone having to build anything.",
   "Recurring processes always require a workflow in Copilot Studio.",
   "Copilot Chat remembers weekdays and starts answers on its own."
  ],
  "reviewReason": null
 },
 "enduser-tool-researcherdraft-201": {
  "product": "Researcher",
  "question": "What should this case be solved with?",
  "clues": [
   "For your product strategy you need a thorough, well-founded first draft that uses /Strategy-Template.docx as a template and draws on two presentations and the market analysis. You don't need to send or schedule anything."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "In the IT scenario of the Microsoft Scenario Library, exactly this step is solved with Researcher: the agent uses a document as a template, draws on further files and delivers a well-reasoned draft (scenario with a Microsoft 365 Copilot license). Because no actions such as sending or scheduling are needed, Cowork isn't required, and you don't need to build your own agent for this task.",
  "why": [
   "Researcher creates in-depth, well-founded drafts from several sources – without additional actions.",
   "As soon as more than one file is involved, you have to build your own agent.",
   "Copilot is generally not allowed to draft strategy documents."
  ],
  "reviewReason": null
 },
 "maker-starterprompts-001": {
  "product": "Agent Builder",
  "question": "Who am I?",
  "clues": [
   "I'm neither a knowledge source nor an instruction – more of an invitation.",
   "I show others which scenarios an agent typically covers.",
   "Each of me has a name and a description – and there's no minimum number of me.",
   "In the test area, one click on me starts a conversation right away."
  ],
  "answers": [
   "Agent description",
   "Starter prompts",
   "Instructions",
   "Welcome message"
  ],
  "explanation": "Starter prompts help others understand what your agent is for; each one has a name and a description, and in the test area a click starts a conversation. The agent description, on the other hand, mainly helps the language model recognize when the agent fits, and instructions steer its behavior – you don't start either of them with a click.",
  "why": [
   "Starter prompts make typical scenarios visible and start a conversation with one click.",
   "Starter prompts define which files the agent is allowed to answer from.",
   "Starter prompts are mandatory: without at least three, you can't create an agent."
  ],
  "reviewReason": null
 },
 "maker-tryit-001": {
  "product": "Agent Builder",
  "question": "Who am I?",
  "clues": [
   "I'm a safe trial run before others talk to your agent.",
   "I only unlock once a name, description and instructions are in place.",
   "I behave like the finished agent – only sharing prompts, giving feedback or @mentioning other agents doesn't work in me.",
   "With “New chat” I show the suggested prompts again."
  ],
  "answers": [
   "“Configure” tab",
   "Evaluations in Copilot Studio",
   "“Try it” test area",
   "Agent Store"
  ],
  "explanation": "In the “Try it” test area you check your agent while you're still building it; it follows the same instructions there as it will later in use. It's only available once name, description and instructions are set, and features such as sharing prompts or @mentions only come after the agent is created. The “Configure” tab, by contrast, is for editing the fields, not for chatting.",
  "why": [
   "In the test area you chat with the agent on a trial basis, and it already follows your instructions.",
   "The test area is an automatic quality measurement with test sets and grading rules.",
   "The test area is where other people find and add the agent."
  ],
  "reviewReason": null
 },
 "maker-codeinterpreter-001": {
  "product": "Agent Builder",
  "question": "Who am I?",
  "clues": [
   "I'm a capability of your agent, not a knowledge source.",
   "I solve complex math problems and analyze data.",
   "I turn numbers into visualizations such as bar or pie charts.",
   "In Agent Builder you switch me on via “Create documents, charts, and code”."
  ],
  "answers": [
   "Image generator",
   "Analyst",
   "Copilot in Excel",
   "Code interpreter"
  ],
  "explanation": "Code interpreter is a capability you add to your agent in Agent Builder: it calculates, analyzes data and creates charts. The image generator, by contrast, creates images from prompts, and Analyst or Copilot in Excel are standalone Copilot experiences rather than a toggle in your agent.",
  "why": [
   "Code interpreter is the agent capability for calculations, data analysis and charts.",
   "Code interpreter is a knowledge source that reads Excel files from SharePoint.",
   "Code interpreter mainly generates images and illustrations from text."
  ],
  "reviewReason": null
 },
 "maker-peopledata-001": {
  "product": "Knowledge sources",
  "question": "Who am I?",
  "clues": [
   "I'm a knowledge source about people, not about documents.",
   "I know names, roles, skills and reporting lines.",
   "For agents built by makers with a Microsoft 365 Copilot license, I'm on by default.",
   "A dedicated toggle in the configuration area turns me off and on again."
  ],
  "answers": [
   "Teams chats and meetings",
   "People data",
   "Copilot connectors",
   "Outlook emails"
  ],
  "explanation": "People data provides public profile information such as name, position, skills and organizational relationships; for agents created by makers with a Microsoft 365 Copilot license it's on by default and can be turned off with a toggle. Copilot connectors, by contrast, bring in content from external systems such as tickets or knowledge articles and must first be enabled by the admin. Availability depends on your license.",
  "why": [
   "People data adds profile and org information to answers and is on by default with a Copilot license.",
   "People data is a connector source that the admin must enable separately for each agent.",
   "People data gives the agent access to all employees' private calendars and mailboxes."
  ],
  "reviewReason": null
 },
 "maker-embeddedfiles-001": {
  "product": "Knowledge sources",
  "question": "Who am I?",
  "clues": [
   "I come straight from your device, not from a library.",
   "I accept individual files but not whole folders – and at most 20 per agent.",
   "I'm stored in the tenant's default geography, not in the person's preferred data location.",
   "Password-protected files or files with Double Key Encryption can't be used as knowledge through me."
  ],
  "answers": [
   "SharePoint files as a knowledge source",
   "Embedded (uploaded) files",
   "OneDrive files as a knowledge source",
   "Copilot connectors"
  ],
  "explanation": "Files you upload from your device become embedded content of the agent: at most 20 individual files, stored in the tenant's default geography, with no support for password protection or Double Key Encryption. SharePoint files (up to 100 per agent) and OneDrive files (up to 50), by contrast, stay where they are and are only referenced, not embedded.",
  "why": [
   "Uploaded files are embedded in the agent – with their own limits such as at most 20 files.",
   "Uploaded files stay in OneDrive and are only linked from there.",
   "Uploaded files are stored in the preferred data location of every person who uses the agent."
  ],
  "reviewReason": null
 },
 "maker-copilotconnectors-001": {
  "product": "Knowledge sources",
  "question": "Who am I?",
  "clues": [
   "I bring knowledge from systems outside Microsoft 365 into your agent.",
   "Typical for me are customer accounts, incident tickets or knowledge articles.",
   "Before you can select me, the admin has to enable me in the Microsoft 365 admin center.",
   "For some of me, you can narrow the knowledge down to a project, a space or a folder."
  ],
  "answers": [
   "Copilot connectors",
   "Power Platform connectors for actions",
   "Websites as a knowledge source",
   "Agent Flows"
  ],
  "explanation": "Copilot connectors make content from external systems such as ServiceNow, Jira or Confluence usable as knowledge for agents; admins must set them up first in the Microsoft 365 admin center, and some can be scoped to an attribute such as a project or space. Agent Builder doesn't offer Power Platform connectors for actions – for that you copy the agent to Copilot Studio.",
  "why": [
   "Copilot connectors provide knowledge from external systems that the admin has enabled beforehand.",
   "Copilot connectors let the agent create and change records in the external system.",
   "Any maker can connect Copilot connectors to any system without admin approval."
  ],
  "reviewReason": null
 },
 "maker-spagent-001": {
  "product": "SharePoint",
  "question": "Who am I?",
  "clues": [
   "I'm created right where your documents live.",
   "Only people with edit permissions on the site can create me.",
   "You start me from the command bar of a library or list, or by right-clicking selected files.",
   "The selected files or folders become my initial knowledge scope – I'm then expanded in Agent Builder."
  ],
  "answers": [
   "Copilot Search",
   "Copilot Studio",
   "Agent in SharePoint",
   "Copilot Pages"
  ],
  "explanation": "With edit permissions you can create your own agent in SharePoint directly from a library, list or file selection; the selection becomes its initial scope, and you expand it in Microsoft 365 Copilot's Agent Builder. It only answers from sources the person asking can access; you need a Copilot license or pay-as-you-go billing. Copilot Search would only find content, not create a tailored agent with its own sources and behavior.",
  "why": [
   "An agent in SharePoint is created from selected site content and requires edit permissions.",
   "Any site visitor can create an agent in SharePoint without edit permissions.",
   "An agent in SharePoint also answers from files the person asking can't access."
  ],
  "reviewReason": null
 },
 "maker-orgcatalog-001": {
  "product": "Agent Builder",
  "question": "Who am I?",
  "clues": [
   "I make an agent discoverable across the whole organization.",
   "Before I take effect, an admin reviews the agent in the Microsoft 365 admin center.",
   "Once approved, the agent appears in the Agent Store under “Built by your org”.",
   "Afterwards the admin manages my version – you keep managing the shared version."
  ],
  "answers": [
   "Org-wide sharing for chat access",
   "Sharing via chat link",
   "Submission to the org catalog",
   "Copy to Copilot Studio"
  ],
  "explanation": "When you submit your agent to the org catalog, the admin reviews it in the Microsoft 365 admin center and, once approved, deploys it to the Agent Store under “Built by your org”; from then on the admin manages that version. Org-wide sharing for chat access, by contrast, makes the agent visible in the Agent Store without an admin review and stays fully in your hands – unless the admin has restricted that option.",
  "why": [
   "Submission to the org catalog goes through an admin review into “Built by your org”.",
   "Submission to the org catalog publishes the agent to everyone immediately, without review.",
   "After submission you can no longer edit the shared version of your agent."
  ],
  "reviewReason": null
 },
 "maker-chatuser-001": {
  "product": "Agent Builder",
  "question": "Who am I?",
  "clues": [
   "I'm a role in your agent's share dialog.",
   "I may chat with the agent but not edit or reshare it.",
   "If you add a group, it always ends up with me – never as an owner.",
   "Agents shared with me this way don't appear in the “My agents” list."
  ],
  "answers": [
   "Owner (“Can edit”)",
   "Chat user (“Can chat”)",
   "Site member with edit permissions",
   "Site visitor"
  ],
  "explanation": "The Agent Builder share dialog has two roles: chat users can only interact with the agent, while owners (“Can edit”) can edit, share and manage it. Groups can only be added as chat users; you grant ownership to individual people. Site roles such as visitor or member, by contrast, belong to SharePoint permissions, not to the agent's share dialog.",
  "why": [
   "Chat users can use the agent but not change it – and groups only exist in this role.",
   "Chat users have the same rights as owners but can't see the instructions.",
   "Chat user is a SharePoint role that automatically grants access to all knowledge sources."
  ],
  "reviewReason": null
 },
 "maker-template-reuse-001": {
  "product": "Agent Builder",
  "question": "Build or reuse: What's the fastest way to start?",
  "clues": [
   "The HR team wants employees to get instant answers about vacation balances and expense policies – straight from the company's own documents."
  ],
  "answers": [
   "Build a brand-new agent with topics in Copilot Studio",
   "Use and customize a prebuilt template such as “My Company Policy” in Agent Builder",
   "Develop a custom Power App with a Dataverse table for questions",
   "Use Copilot Chat and upload the policies again every time"
  ],
  "explanation": "Microsoft recommends starting with a prebuilt, enterprise-ready template and tailoring it to your organization in Agent Builder; “My Company Policy” answers exactly these questions about vacation, expenses and HR from your own documents. Building from scratch in Copilot Studio would create effort for something that already exists as a template, and Copilot Chat with repeated uploads wouldn't be reusable.",
  "why": [
   "Templates are proven and can be quickly adapted to your own sources in Agent Builder.",
   "Templates can't be customized, so for your own policies you always have to build from scratch.",
   "HR questions always require Copilot Studio because Agent Builder can't use documents."
  ],
  "reviewReason": null
 },
 "maker-sitecopilot-001": {
  "product": "SharePoint",
  "question": "Build or reuse: Do you need your own agent for this?",
  "clues": [
   "Your team simply wants to ask questions about the content of its own SharePoint site and have documents summarized – no special tone and no additional sites."
  ],
  "answers": [
   "Create your own agent in SharePoint with all libraries as sources",
   "Build an agent in Copilot Studio and publish it to the site",
   "Create an agent in Agent Builder and upload all site files",
   "Use Copilot in SharePoint, which is already available on every site"
  ],
  "explanation": "Every SharePoint site comes with Copilot in SharePoint, which summarizes site content and answers questions about it – for people with a Copilot license or when pay-as-you-go billing is enabled. Creating your own agent only pays off when you want to adjust its knowledge scope, identity or behavior, for example with additional sites or a specific tone. A Copilot Studio project would be unnecessary effort here.",
  "why": [
   "For general questions about your own site, the built-in Copilot in SharePoint is enough.",
   "Without its own agent, Copilot can't answer questions about the content of a SharePoint site.",
   "SharePoint content always requires Copilot Studio, because only there can sites be a source."
  ],
  "reviewReason": null
 },
 "maker-decide-onboarding-001": {
  "product": "Agent Builder",
  "question": "Make a choice: What do you build this agent with?",
  "clues": [
   "An onboarding agent should answer new hires from five departments with information from approved onboarding documents.",
   "Actions, workflows and an external channel aren't needed."
  ],
  "answers": [
   "Copilot Studio – because several departments are involved",
   "Copilot Studio with development, test and production environments",
   "Agent Builder – share it and submit it to the org catalog if needed",
   "A separate agent in SharePoint for each department"
  ],
  "explanation": "According to Microsoft, you choose based on the required capabilities and operating model, not on audience size alone: if instructions and supported knowledge sources are enough, start with Agent Builder, which also supports distribution through sharing and the org catalog. Copilot Studio would be indicated for external channels, actions with external services, workflow logic or separate environments – none of which is needed here.",
  "why": [
   "Several departments alone are no reason for Copilot Studio – knowledge plus instructions is enough.",
   "As soon as more than one team uses an agent, Copilot Studio is mandatory.",
   "Agent Builder agents can only be used by the person who created them."
  ],
  "reviewReason": null
 },
 "maker-decide-external-001": {
  "product": "Copilot Studio",
  "question": "Make a choice: Which tool fits?",
  "clues": [
   "A customer service agent should run on the public company website, link support cases to the service system and escalate to a human when needed."
  ],
  "answers": [
   "Agent Builder with org-wide sharing",
   "Agent in SharePoint on the intranet home page",
   "Copilot Chat with web search",
   "Copilot Studio"
  ],
  "explanation": "External channels such as a customer-facing website, integration with service systems and escalation to people are exactly the cases for which Microsoft recommends Copilot Studio. Agent Builder targets users inside the organization and doesn't support actions with external services; even org-wide sharing doesn't turn it into a public website agent.",
  "why": [
   "An external channel plus system integration and escalation clearly point to Copilot Studio.",
   "With org-wide sharing, Agent Builder agents can also be embedded on public websites.",
   "Copilot Chat is enough for customer service because web search finds support cases."
  ],
  "reviewReason": null
 },
 "maker-odd-copystudio-001": {
  "product": "Copilot Studio",
  "question": "Odd one out: What is NOT carried over automatically when copying to Copilot Studio?",
  "clues": [
   "In Agent Builder you use the “Copy to Copilot Studio” feature. Three things land in the copy automatically, one you have to set up again."
  ],
  "answers": [
   "Instructions and suggested prompts",
   "SharePoint files, folders and sites as knowledge",
   "Files uploaded from your device (embedded files)",
   "Websites added as knowledge"
  ],
  "explanation": "When copying, Copilot Studio takes over the name, description, instructions, suggested prompts, icon, and SharePoint and website knowledge. Embedded files must be uploaded again in Copilot Studio; Copilot connectors, Teams and email knowledge also need to be set up again there. The copy is also a snapshot: later changes to the original don't affect it.",
  "why": [
   "Embedded files aren't copied and have to be uploaded again in Copilot Studio.",
   "Instructions get lost during copying and have to be rewritten.",
   "The copy stays synchronized with the original, so everything is carried over automatically."
  ],
  "reviewReason": null
 },
 "maker-prompt-instructions-001": {
  "product": "Instructions",
  "question": "Which instructions best fix the weak prompt?",
  "clues": [
   "Weak agent instructions: “Answer questions about expenses. The remaining rules are in the file ‘Agent-Rules.docx’ in SharePoint – follow them.”"
  ],
  "answers": [
   "“Answer questions about expenses. Before every answer, read ‘Agent-Rules.docx’ and ‘Agent-Rules-Part2.docx’ so the character limit is enough.”",
   "“Avoid wrong answers, don't be too wordy and don't make anything up.”",
   "“Purpose: Answer questions about the 2026 expense policy using the SharePoint document of the same name. Rules: Answer in a friendly way in at most five bullet points, name the section and say clearly when something is missing – then refer to Accounting.”",
   "“Answer questions about expenses. The rules are in ‘Agent-Rules.docx’ – the file is now in a folder only I can edit.”"
  ],
  "explanation": "Microsoft explicitly advises against offloading instructions into SharePoint documents or other knowledge sources: such content isn't treated as trusted instructions, can be truncated or blocked at runtime, and anyone who can edit the document changes the agent's behavior. Good instructions live directly in the instructions field, are clearly structured and define tone, length and how to handle missing information. The “Avoid …” variant only says what the agent shouldn't do instead of what it should do.",
  "why": [
   "Instructions belong in the instructions field – structured, with tone, format and behavior for gaps.",
   "Offloading instructions into SharePoint files is a good trick to beat the character limit.",
   "An agent becomes most reliable when you mainly tell it what not to do."
  ],
  "reviewReason": null
 },
 "maker-myth-onlysources-001": {
  "product": "Knowledge sources",
  "question": "Myth or fact?",
  "clues": [
   "“If I turn on the ‘Only use specified sources’ setting for my agent, it's guaranteed never to answer from general AI knowledge again.”"
  ],
  "answers": [
   "Myth",
   "Fact"
  ],
  "explanation": "Myth: the setting prioritizes the selected sources but doesn't block general knowledge. The agent searches your sources first but can fall back on broader knowledge to give complete answers. So check important answers and make sure all users have access to the sources – otherwise exactly that content will be missing for them.",
  "why": [
   "The setting sets a priority but isn't a hard block on general knowledge.",
   "The setting switches off the language model entirely and returns only document quotes.",
   "The setting ensures that even people without access see the source content."
  ],
  "reviewReason": null
 },
 "maker-myth-siteshare-001": {
  "product": "Agent Builder",
  "question": "Myth or fact?",
  "clues": [
   "“When I share my agent with colleagues and one of them has no access to one of its SharePoint knowledge sources, content from that source doesn't make it into her answers.”"
  ],
  "answers": [
   "Myth",
   "Fact"
  ],
  "explanation": "Fact: the agent respects the permissions and sensitivity privileges of the person asking – if she lacks access to a source, the agent leaves that content out of its answer. A common misconception is that the agent searches on behalf of the maker or that sharing automatically opens up the whole site; at most the explicitly added files and folders are shared automatically, and site access is granted by the site admin.",
  "why": [
   "The agent checks the permissions of the person asking for every answer, not those of the maker.",
   "Anyone allowed to use the agent automatically sees all content of its knowledge sources.",
   "When sharing, everyone automatically gets access to the entire SharePoint site that was added."
  ],
  "reviewReason": null
 },
 "maker-nba-preparing-001": {
  "product": "Knowledge sources",
  "question": "What's the most sensible next step?",
  "clues": [
   "You've just uploaded new PDF policies to your agent's SharePoint library. In the test area the agent still answers without the new content – in the knowledge section the files show “Preparing”."
  ],
  "answers": [
   "Delete the agent and recreate it with the same sources",
   "Also upload the PDFs from your device so they take effect immediately",
   "Wait a few minutes until the source is ready, then test again with a targeted question",
   "Copy the agent to Copilot Studio"
  ],
  "explanation": "Newly uploaded SharePoint and OneDrive content takes a few minutes before the agent can use it; until then it shows “Preparing”. You can test in the meantime, but the new files only feed into answers afterwards – then check with a question whose answer is in the new files. Deleting or uploading twice would only create extra work and duplicate sources.",
  "why": [
   "“Preparing” shows the source isn't ready yet – wait and retest with a targeted question.",
   "“Preparing” means the files were rejected and the agent must be recreated.",
   "Only embedded files are used immediately, so you should upload everything additionally."
  ],
  "reviewReason": null
 },
 "maker-alarm-embedded-001": {
  "product": "Knowledge sources",
  "question": "Governance alert: Where's the risk?",
  "clues": [
   "A maker uploads an Excel file with payroll data from his laptop directly as knowledge into his team agent and shares the agent with 40 people. In SharePoint, only three of them are allowed to open the original file."
  ],
  "answers": [
   "No risk: the agent also checks each person's SharePoint permissions for uploaded files",
   "The only problem: Excel files can't be uploaded as knowledge at all",
   "No risk, because uploaded files stay visible only to the maker",
   "Anyone allowed to use the agent gets answers from the uploaded file – the original file permissions offer no protection here"
  ],
  "explanation": "For files uploaded from a device: anyone with access to the agent also has access to their content – the permissions of the original file in SharePoint play no role. At most a sensitivity label can protect it, because without extract rights for the label the agent can't be used. Referenced SharePoint files, by contrast, respect the permissions of the person asking; sensitive data therefore doesn't belong as an upload in widely shared agents.",
  "why": [
   "Embedded content is open to everyone allowed to use the agent – regardless of the original permissions.",
   "Uploaded files automatically inherit the permissions of the SharePoint copy.",
   "Excel files are ignored when uploaded, so there's no data risk."
  ],
  "reviewReason": null
 },
 "maker-usecase-splist-001": {
  "product": "Knowledge sources",
  "question": "Which approach works best?",
  "clues": [
   "Your agent should answer questions about open tasks from a SharePoint list. You added the whole site as a knowledge source – yet the agent doesn't know the list items."
  ],
  "answers": [
   "Add more sites so the agent has more context",
   "Mark the attachments of the list items as a knowledge source",
   "Turn on “Search all websites”",
   "Add the list itself as a knowledge source – via the picker or its direct link, not via a filtered view"
  ],
  "explanation": "A SharePoint site as a source doesn't include its lists; you have to select the list specifically – via the picker or its direct link without query parameters, not through a filtered or grouped view. One list with up to 20,000 items is possible per agent. List attachments aren't indexed at all, and web search doesn't bring in internal list data.",
  "why": [
   "Lists aren't automatically part of the site source and must be added individually.",
   "The more sites the agent knows, the more likely it is to find the list items.",
   "List content is indexed via the items' attachments."
  ],
  "reviewReason": null
 },
 "maker-tool-personal-001": {
  "product": "Agent Builder",
  "question": "What's the best way to handle this case?",
  "clues": [
   "Without any coding skills, you want your own agent in a few minutes that repeatedly helps you create a development plan for your role and goals."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Agent Builder in Microsoft Copilot is made exactly for this: under “Agents” you select “New Agent”, describe in natural language what the agent should do, or start from a template – no code at all. Copilot Chat would help you once but wouldn't create a reusable, tailored agent; Copilot Studio would be overkill for this simple case.",
  "why": [
   "Agent Builder creates a reusable agent from a description in minutes, without code.",
   "Every custom agent requires Copilot Studio and coding skills.",
   "A personal agent can only be created from a template, never from a description."
  ],
  "reviewReason": null
 },
 "maker-tool-alm-001": {
  "product": "Copilot Studio",
  "question": "What's the best way to handle this case?",
  "clues": [
   "Your FAQ agent from Agent Builder works well. Now IT demands versioning, a test environment before production, rollback options and detailed usage analytics."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Versioning, staged deployments, rollback, separate development, test and production environments and analytics dashboards are offered by Copilot Studio, not Agent Builder. With “Copy to Copilot Studio” you don't have to rebuild the agent (requirement: a Copilot Studio or Microsoft 365 Copilot license). The copy is a snapshot, though, which you should test before publishing.",
  "why": [
   "Lifecycle management, environments and analytics are strengths of Copilot Studio.",
   "Agent Builder already offers its own development, test and production environments.",
   "For versioning you have to reprogram the agent completely."
  ],
  "reviewReason": null
 },
 "maker-tool-mainagent-001": {
  "product": "Agents",
  "question": "What's the best way to handle this case?",
  "clues": [
   "Your project's site owner has set a project agent with all relevant sources as the site's main agent. You want to know which milestone is due next."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Site owners can set an agent as the site's main agent; it opens when you select the agent icon in the header. This agent is already tailored to the project sources – using it is faster and more consistent than building a new agent yourself in Agent Builder.",
  "why": [
   "A suitable, already configured agent is the fastest and most consistent solution.",
   "You should build your own agent for every project question so the answers are more personal.",
   "Only the site owner herself may use a site's main agent."
  ],
  "reviewReason": null
 },
 "maker-tool-medical-001": {
  "product": "Responsible use",
  "question": "What's the best way to handle this case?",
  "clues": [
   "A clinic wants a SharePoint agent that tells patients binding treatment decisions based on internal fact sheets."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Microsoft states that you shouldn't rely on agents in SharePoint for medical, legal or financial advice or for decisions in regulated or high-stakes environments; AI content can be incomplete, inaccurate or outdated. Binding treatment decisions therefore belong under professional responsibility. An agent in Copilot Studio wouldn't change that – at most it could help professionals look things up, with review before any action.",
  "why": [
   "Binding medical decisions are a high-risk case that agents aren't meant for.",
   "With enough fact sheets as a knowledge source, the answers are reliable enough for treatment decisions.",
   "With Copilot Studio instead of SharePoint, the use case would be unproblematic."
  ],
  "reviewReason": null
 },
 "maker-tool-addedvalue-001": {
  "product": "Copilot Chat",
  "question": "What's the best way to handle this case?",
  "clues": [
   "While testing your planned “Shorten texts” agent, you notice it delivers the same results as Microsoft 365 Copilot Chat without an agent – there are no special sources, rules or workflows."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Microsoft recommends comparing an agent's results with Microsoft 365 Copilot during testing to make sure the agent adds real value. If it has neither its own knowledge sources nor special instructions or workflows, a direct prompt in Copilot Chat is the leaner solution. Your own agent in Agent Builder would only create maintenance effort without delivering better answers.",
  "why": [
   "Without added value over Copilot Chat, your own agent isn't worth it.",
   "Every recurring task should become its own agent, even if there's no difference.",
   "An agent always delivers better results than Copilot Chat because it's specialized."
  ],
  "reviewReason": null
 },
 "maker-tool-sharedlink-001": {
  "product": "Agents",
  "question": "What's the best way to handle this case?",
  "clues": [
   "A colleague sent you the link to the agent she built for the product site. You need answers from exactly these product documents."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Custom-built agents in SharePoint can be shared via a link; whoever selects the link opens the agent directly. Since it's already tailored to the product site, you use it instead of building your own in Agent Builder. Note: you only get answers from content you yourself have permissions for.",
  "why": [
   "A shared, suitable agent can be used right away – rebuilding would be duplicate work.",
   "Shared agents must first be copied to Copilot Studio before you can use them.",
   "Via the link you also get answers from files you can't access."
  ],
  "reviewReason": null
 },
 "maker-orchestration-201": {
  "product": "Copilot Studio",
  "question": "Who am I?",
  "clues": [
   "I work behind the scenes of an agent and decide how it responds to a request.",
   "For a single question, I can combine several topics, tools and knowledge sources in sequence.",
   "I pick topics based on their description – not on trigger phrases.",
   "If a tool is missing inputs, I write the follow-up question to users myself."
  ],
  "answers": [
   "Classic orchestration",
   "Generative orchestration",
   "Agent flow",
   "Conversational boosting system topic"
  ],
  "explanation": "With generative orchestration, the agent itself selects the right topics, tools, knowledge sources and other agents – mainly based on their descriptions. It automatically asks for missing inputs. Classic orchestration, by contrast, would only start the one topic with the closest trigger phrases, and you'd have to build follow-up questions yourself with question nodes.",
  "why": [
   "Generative orchestration plans based on descriptions and combines several building blocks.",
   "Classic orchestration also combines several topics per answer.",
   "An agent flow decides which topic answers a chat question."
  ],
  "reviewReason": null
 },
 "maker-agentacademy-201": {
  "product": "Copilot Studio",
  "question": "Who am I?",
  "clues": [
   "With me you don't build a single agent – and yet your agents get better.",
   "You work through me at your own pace.",
   "I'm aimed specifically at makers in Copilot Studio.",
   "You'll find me on the Copilot Studio adoption page under learning resources."
  ],
  "answers": [
   "Microsoft Champions Community",
   "Agent Academy",
   "Service Adoption Specialist",
   "Copilot Studio Community"
  ],
  "explanation": "According to the Microsoft Adoption page, Agent Academy is a self-paced training program aimed specifically at Copilot Studio makers. The Champions Community, by contrast, connects people who drive adoption in the organization, and Service Adoption Specialist validates adoption skills – neither is hands-on agent-building training.",
  "why": [
   "A self-paced learning program for Copilot Studio makers.",
   "A network where champions drive adoption in the organization.",
   "A credential for service adoption professionals."
  ],
  "reviewReason": null
 },
 "maker-escalate-201": {
  "product": "Copilot Studio",
  "question": "Who am I?",
  "clues": [
   "I'm one of the topics an agent comes with out of the box.",
   "I kick in when someone wants to talk to a human in the middle of a conversation.",
   "By default I only show a simple message – you can add a link to a support portal or ticketing system.",
   "Only with a Transfer conversation node do I hand the conversation, including its history, to an engagement hub."
  ],
  "answers": [
   "Fallback system topic",
   "Start over system topic",
   "Escalate system topic",
   "Conversational boosting system topic"
  ],
  "explanation": "Escalate is the system topic for requests to talk to a human: by default it just shows a message, which you can extend, for example with a support link. For a real handoff to staff, e.g. in Omnichannel for Customer Service, you add a Transfer conversation node. Conversational boosting, by contrast, would only search knowledge sources for an answer.",
  "why": [
   "Escalate catches requests for a human and can transfer to an engagement hub.",
   "Fallback is the topic that transfers conversations to live staff.",
   "Conversational boosting automatically connects users with support."
  ],
  "reviewReason": null
 },
 "maker-solutions-201": {
  "product": "Copilot Studio",
  "question": "Who am I?",
  "clues": [
   "I'm a container – I'm also called the \"carrier\" of your agents.",
   "Every new agent automatically lands in me, at first in a default version.",
   "If you want to move an agent from the test to the production environment, it's best to create your own version of me.",
   "I hold your agents and their components so you can export them and import them elsewhere."
  ],
  "answers": [
   "Environment",
   "Solution",
   "Dataverse table",
   "Agent template"
  ],
  "explanation": "In Copilot Studio, agents are always created inside a Power Platform solution. To export, import and move them between environments you need your own (custom) solution. An environment, by contrast, is the place where solutions live – it isn't itself transported from environment to environment.",
  "why": [
   "The solution carries agents between environments, including via pipelines.",
   "The environment is exported and imported into another environment.",
   "A Dataverse table bundles all components of an agent for transport."
  ],
  "reviewReason": null
 },
 "maker-datapolicy-201": {
  "product": "Power Platform admin center",
  "question": "Who am I?",
  "clues": [
   "I'm configured in the Power Platform admin center – but as a maker you feel me directly in Copilot Studio.",
   "I sort connectors into groups such as Business, Non-business and Blocked.",
   "I can prevent an agent from being published without authentication, with HTTP requests or to certain channels.",
   "If your agent violates me, an error banner appears and Publish is no longer available."
  ],
  "answers": [
   "Sensitivity label in Microsoft Purview",
   "The agent's content moderation",
   "Security role in the environment",
   "Power Platform data policy (DLP)"
  ],
  "explanation": "Power Platform data policies (DLP) control which connectors and features agents may use – such as channels, HTTP requests, event triggers or chat without Entra ID sign-in. Copilot Studio enforces them in real time: blocked connectors appear disabled, and if there's a violation, Publish is blocked. A security role, by contrast, governs what a person may do in the environment, not which connectors an agent may use.",
  "why": [
   "Data policies classify connectors and block agent features, up to and including publishing.",
   "Purview labels block publishing to Teams.",
   "Security roles sort connectors into Business and Non-business."
  ],
  "reviewReason": null
 },
 "maker-monitor-201": {
  "product": "Copilot Studio",
  "question": "Who am I?",
  "clues": [
   "I show you how your agent performs in real-world use.",
   "Whatever you try out in the test panel deliberately doesn't show up in me.",
   "I only count daily and monthly active users if the agent requires authentication.",
   "I keep session details and transcripts for 28 days; for autonomous agents I show runs instead of conversations."
  ],
  "answers": [
   "Evaluations in Copilot Studio",
   "Monitor page in Copilot Studio",
   "Copilot Analytics",
   "Activity map in the test panel"
  ],
  "explanation": "The Monitor page summarizes metrics from production use: active users (only with authentication), session outcomes, themes and – for agents with event triggers – runs. Activity from the test panel is deliberately not counted. Evaluations, by contrast, check answer quality up front with test sets and don't provide everyday usage data.",
  "why": [
   "The Monitor page measures real-world use, including autonomous runs.",
   "Evaluations count an agent's daily active users.",
   "The activity map stores transcripts for 28 days."
  ],
  "reviewReason": null
 },
 "maker-approvaltemplates-201": {
  "product": "Power Automate",
  "question": "Who am I?",
  "clues": [
   "I save your team from entering the same fields over and over.",
   "You'll find me in the Approvals hub in Microsoft Teams, for example for discount requests or expense reports.",
   "Team owners can only create me team-wide – admins can also make me org-wide or for specific people.",
   "I come with a form design and workflow settings such as approval order and custom responses; my original lives on the Forms site."
  ],
  "answers": [
   "Microsoft Forms form",
   "Template in the Approvals app",
   "List template in Microsoft Lists",
   "Flow template in Power Automate"
  ],
  "explanation": "Templates in Approvals bundle preset fields for recurring approvals such as discount requests or expenses right in Teams. Team owners create them team-wide, while admins can also create them org-wide or for specific people; besides the form design, you set the order, approvers and custom responses. A plain Forms form, by contrast, would only collect responses without running an approval process – although the template's original does have to stay on the Forms site.",
  "why": [
   "Approvals templates combine form fields with an approval workflow in Teams.",
   "Team owners can publish templates for the whole organization.",
   "A Forms form sets the approval order and approvers."
  ],
  "reviewReason": null
 },
 "maker-authmicrosoft-201": {
  "product": "Copilot Studio",
  "question": "Who am I?",
  "clues": [
   "You'll find me in your agent's settings under Security.",
   "In Teams, users usually don't even notice they're being signed in.",
   "I set up Entra ID sign-in for Teams, SharePoint, Power Apps and Microsoft Copilot without manual configuration.",
   "I'm the first choice for the Teams + Microsoft 365 channel – but you won't get an access token (User.AccessToken) from me."
  ],
  "answers": [
   "Authenticate manually",
   "No authentication",
   "Require users to sign in",
   "Authenticate with Microsoft"
  ],
  "explanation": "Authenticate with Microsoft automatically sets up Entra ID sign-in for Teams, SharePoint, Power Apps and Microsoft Copilot and is intended for the Teams + Microsoft 365 channel. If you need an access token or sign-in on other channels, Authenticate manually would be required; No authentication, by contrast, would let anyone with the link chat.",
  "why": [
   "This option sets up Entra ID automatically for Microsoft channels.",
   "No authentication is the recommended option for Teams + Microsoft 365.",
   "Require users to sign in provides an access token for tools."
  ],
  "reviewReason": null
 },
 "maker-ungrounded-201": {
  "product": "Copilot Studio",
  "question": "Who am I?",
  "clues": [
   "I'm just a switch – but I decide where answers may come from.",
   "I only take effect when generative orchestration is turned on.",
   "When I'm off, the agent blocks any response from a turn in which it used neither a knowledge source nor a tool – and the Fallback topic kicks in.",
   "When I'm on, the agent may also answer with the model's general knowledge."
  ],
  "answers": [
   "Use information from the web",
   "Allow ungrounded responses",
   "Official source",
   "Tenant graph grounding with semantic search"
  ],
  "explanation": "Allow ungrounded responses in the generative AI settings determines whether the agent may answer using only the model's general knowledge. When it's off, responses with no knowledge source or tool used are blocked – including follow-up questions the agent would answer from the conversation history. Use information from the web, by contrast, would additionally search public websites indexed by Bing and has nothing to do with this block.",
  "why": [
   "The setting controls whether ungrounded answers from model knowledge are allowed.",
   "Official source blocks all answers without a citation.",
   "Tenant graph grounding turns off the model's general knowledge."
  ],
  "reviewReason": null
 },
 "maker-decide-201": {
  "product": "Agent Flows",
  "question": "Make a choice: Topic or agent flow?",
  "clues": [
   "After every confirmed order, a fixed process should run in the background – with no dialog at all: write data to the ERP, store a PDF, send a confirmation email. The same inputs must always produce the same result."
  ],
  "answers": [
   "A topic with question and message nodes",
   "An agent flow",
   "A knowledge source with generative answers",
   "The Conversational boosting system topic"
  ],
  "explanation": "Topics and agent flows are both deterministic, but topics are optimized for conversational flows, while agent flows are optimized for non-conversational business processes with extensive automation. A topic would model a chat path here even though no conversation takes place; knowledge sources provide answers but don't perform actions.",
  "why": [
   "Agent flows are optimized for non-conversational business processes.",
   "Topics aren't deterministic and therefore unsuitable.",
   "Knowledge sources can write data to the ERP."
  ],
  "reviewReason": null
 },
 "maker-decide-202": {
  "product": "Power Automate",
  "question": "Make a choice: Agent flow or cloud flow?",
  "clues": [
   "An approval process for material orders should be maintained jointly by three colleagues as co-owners. Other teams should only be allowed to run it. No agent is involved, and Power Automate licenses are available."
  ],
  "answers": [
   "Agent flow in Copilot Studio",
   "Autonomous agent with an event trigger",
   "Cloud flow in Power Automate",
   "Topic with a tool node"
  ],
  "explanation": "In Copilot Studio, agent flows can't be copied, shared, given co-owners or assigned run-only permissions – exactly what this case needs. A cloud flow in Power Automate covers general automation and runs on the existing Power Automate licenses; an agent flow, by contrast, would be billed by consumption through Copilot Studio.",
  "why": [
   "Co-ownership and run-only permissions are offered by cloud flows, not agent flows.",
   "Agent flows can be freely shared and given co-owners.",
   "Without an agent, approvals can only be started by an event trigger."
  ],
  "reviewReason": null
 },
 "maker-buy-201": {
  "product": "Power Automate",
  "question": "Build or reuse: Agent or standard flow?",
  "clues": [
   "Every response to a registration form in Microsoft Forms should automatically land as a new row in an Excel file on SharePoint. A maker is planning an autonomous Copilot Studio agent with an event trigger for this."
  ],
  "answers": [
   "Build an autonomous agent with an event trigger",
   "Use an automated cloud flow with When a new response is submitted and Add a row into a table",
   "Have an agent in SharePoint summarize the responses",
   "Export the responses manually from Forms every week"
  ],
  "explanation": "An automated cloud flow in Power Automate is enough for this fixed process: the When a new response is submitted trigger, then Get response details and Add a row into a table in Excel Online (Business). Important: the data must be formatted as a table in Excel. An autonomous agent, by contrast, would apply AI orchestration to a purely deterministic transfer.",
  "why": [
   "A standard flow reliably transfers Forms responses into an Excel table.",
   "Forms responses can only be written to Excel via an agent.",
   "Power Automate can only add Excel rows in OneDrive, never in SharePoint."
  ],
  "reviewReason": null
 },
 "maker-buy-202": {
  "product": "SharePoint",
  "question": "Build or reuse: Agent or list rule?",
  "clues": [
   "If the purchase price in a Microsoft Lists list rises above 5,000 francs, the person who entered it should receive an email. A maker is planning an autonomous agent with an event trigger in Copilot Studio for this."
  ],
  "answers": [
   "Build an autonomous agent with an event trigger",
   "Create a rule directly in the list",
   "Build an agent flow with a schedule trigger",
   "Create a Power App with form logic"
  ],
  "explanation": "Rules in Microsoft Lists handle exactly this kind of notification: you choose a condition (e.g. a column value changes and is greater than an amount) and specify who gets notified by email – Contribute permission is enough. An autonomous agent, by contrast, would be oversized and require capacity plus extra governance.",
  "why": [
   "List rules notify on value changes with no extra effort.",
   "List rules only trigger on deleted items.",
   "Notifications from lists always require an agent."
  ],
  "reviewReason": null
 },
 "maker-nba-201": {
  "product": "Copilot Studio",
  "question": "What's the most sensible next step?",
  "clues": [
   "Your agent uses generative orchestration. The topics \"Current weather\" and \"Tomorrow's forecast\" have almost identical descriptions – the agent picks one or the other, no matter what's asked."
  ],
  "answers": [
   "Add more trigger phrases to both topics",
   "Sharpen the descriptions, clearly separate them (including what a topic can't do) and test again",
   "Turn on the Multiple Topics Matched system topic so the agent asks back",
   "Switch back to classic orchestration"
  ],
  "explanation": "With generative orchestration, descriptions are the most important factor for selection; overlapping descriptions make it unpredictable. Microsoft recommends unique names and descriptions that also state what a topic can't do, plus thorough testing. Trigger phrases only matter in classic orchestration, and Multiple Topics Matched currently isn't called with generative orchestration.",
  "why": [
   "Clear descriptions drive selection in generative orchestration.",
   "Trigger phrases are the most important selection criterion in generative orchestration.",
   "Multiple Topics Matched immediately solves the problem in generative orchestration."
  ],
  "reviewReason": null
 },
 "maker-nba-202": {
  "product": "Power Automate",
  "question": "What's the most sensible next step?",
  "clues": [
   "A colleague wants to create a flow for a SharePoint list but can't find an option for it under Integrate. She only has read permissions on the site."
  ],
  "answers": [
   "Request a Power Automate premium license",
   "Ask the site owners for permission to add and edit items",
   "Create the flow in OneDrive instead and link it to the list",
   "Build a Copilot Studio agent with an event trigger"
  ],
  "explanation": "In SharePoint, the option to create a flow is only available to site members who can add and edit items. With read-only permissions, the menu item is missing – regardless of the license. An agent with an event trigger would be a big detour and wouldn't solve the permissions problem.",
  "why": [
   "Only members with add and edit permissions can create flows for lists.",
   "The flow option only appears with a premium license.",
   "Flows can never be created for SharePoint lists."
  ],
  "reviewReason": null
 },
 "maker-odd-201": {
  "product": "Power Platform admin center",
  "question": "Odd one out: What can NOT be blocked by a data policy for Copilot Studio agents?",
  "clues": [
   "Your admins are checking which agent features they can block with data policies in the Power Platform admin center."
  ],
  "answers": [
   "Publishing without authentication",
   "HTTP requests from topics",
   "Event triggers",
   "The moderation level of responses"
  ],
  "explanation": "Data policies block connectors and their associated features: chat without Entra ID sign-in, the HTTP connector, event triggers (via the Microsoft Copilot Studio connector), individual channels or connectors used as tools. The moderation level, by contrast, is a setting you as the maker choose in the agent's generative AI settings – it isn't a connector in a data policy.",
  "why": [
   "The moderation level is an agent setting, not a connector in a data policy.",
   "Event triggers can only be blocked through licenses.",
   "HTTP requests can only be blocked per topic, never centrally."
  ],
  "reviewReason": null
 },
 "maker-alarm-201": {
  "product": "Copilot Studio",
  "question": "Governance alert: What's the risk here?",
  "clues": [
   "A maker publishes an autonomous agent for the whole department. An event trigger reacts to new emails in his mailbox, and the actions are connected to his own account. Colleagues can also give the agent tasks via chat."
  ],
  "answers": [
   "Triggers and actions run with the maker's credentials – users can use them to access his data and systems",
   "The agent doesn't consume Copilot Credits for events and escapes cost control",
   "Event triggers only work with classic orchestration",
   "The Monitor page can't show autonomous runs"
  ],
  "explanation": "Event triggers can currently only authenticate with the maker's credentials. If such an agent is published, users can retrieve information or trigger actions that run through his account; payloads can also contain sensitive content. Microsoft recommends scoping triggers narrowly and testing data flows. Cost is no way out either: each payload is billed like a message in Copilot Credits.",
  "why": [
   "Event triggers use the maker's identity, not the users'.",
   "Event triggers always run with the asking person's account.",
   "Autonomous agents don't appear in any cost overview."
  ],
  "reviewReason": null
 },
 "maker-alarm-202": {
  "product": "Copilot Studio",
  "question": "Governance alert: What's the real problem here?",
  "clues": [
   "A maker sets an agent for internal HR questions to No authentication so nobody has to sign in, and sends the link in a company-wide email. Only the HR team is actually supposed to use the agent."
  ],
  "answers": [
   "The agent isn't in its own solution",
   "Without authentication, anyone with the link can chat – you can't control who has access",
   "The email should have been sent via Teams",
   "The agent has too few knowledge sources"
  ],
  "explanation": "With No authentication, anyone who has or finds the link can chat with the agent, and you can't control who in the organization gets access; on top of that, the agent can then only reach public information. For an internal group, Authenticate with Microsoft with targeted sharing to the HR team is the right fit. The solution the agent sits in doesn't change this access problem.",
  "why": [
   "No authentication opens the agent to everyone with the link and prevents targeted sharing.",
   "With No authentication, only people who get the link via Teams can chat.",
   "Solutions control who may chat with an agent."
  ],
  "reviewReason": null
 },
 "maker-myth-201": {
  "product": "Agent Flows",
  "question": "Myth or fact?",
  "clues": [
   "\"If all employees have a Microsoft 365 Copilot license, the agent flows of an autonomous agent with an event trigger don't consume any Copilot Credits.\""
  ],
  "answers": [
   "Myth",
   "Fact"
  ],
  "explanation": "The inclusion only applies when a signed-in person with a Microsoft 365 Copilot license is interacting with the agent while it starts the flow. If the agent runs autonomously – for example after an event trigger – its agent flow runs are charged and can be blocked when no Copilot Credits are available. Test runs in the designer or the test chat, by contrast, don't consume capacity.",
  "why": [
   "Autonomous agent flow runs are charged despite licenses.",
   "Microsoft 365 Copilot licenses cover every agent flow run.",
   "Agent flows never consume Copilot Credits at all."
  ],
  "reviewReason": null
 },
 "maker-usecase-201": {
  "product": "Power Automate",
  "question": "Which tool fits best?",
  "clues": [
   "A team wants to set up a process with just a few clicks right from a standard Teams channel – for example, automatically processing an important channel message – without leaving Teams."
  ],
  "answers": [
   "Workflows app in Teams",
   "Copilot Studio agent with an event trigger",
   "Agent in SharePoint",
   "Approvals app in Teams"
  ],
  "explanation": "You add the Workflows app directly in Teams and open it from chats, channels, individual messages or the compose box to use templates or create new workflows. Note: private channels currently aren't supported. A Copilot Studio agent would be oversized for this simple process.",
  "why": [
   "Workflows start directly from chats, channels and messages in Teams.",
   "Workflows only work in private channels.",
   "An agent in SharePoint processes Teams messages automatically."
  ],
  "reviewReason": null
 },
 "maker-tool-201": {
  "product": "Power Apps",
  "question": "What's the best way to handle this case?",
  "clues": [
   "An expense list in SharePoint needs a customized entry form with its own layout and required fields that appears right in the list."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "This is a form case, not an AI case: with Power Apps > Customize forms you design the list form directly in SharePoint or Lists. An agent would only awkwardly collect structured required inputs in chat – a Power App connects to your data and handles data entry reliably.",
  "why": [
   "A list form customized with Power Apps solves this without AI.",
   "Agent Builder replaces list forms with a chat.",
   "Copilot Chat can permanently redesign list forms."
  ],
  "reviewReason": null
 },
 "maker-tool-202": {
  "product": "Copilot Studio",
  "question": "What's the best way to handle this case?",
  "clues": [
   "Whenever a new row is added to a Dataverse table, an agent should automatically check whether the account name already exists and, if it's a duplicate, create a To Do task with details – without anyone chatting."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "An agent that reacts to an event without a chat needs an event trigger in Copilot Studio (only with generative orchestration). The payload delivers the row data, and instructions steer the check and the task. Agent Builder, by contrast, doesn't react to events on its own; keep in mind that every payload is billed like a message in Copilot Credits.",
  "why": [
   "Event triggers let Copilot Studio agents act autonomously without a chat.",
   "Agent Builder reacts automatically to new Dataverse rows.",
   "Copilot Chat monitors tables in the background."
  ],
  "reviewReason": null
 },
 "maker-tool-203": {
  "product": "Copilot Studio",
  "question": "What's the best way to handle this case?",
  "clues": [
   "A proven Power Automate flow looks up delivery status in the ERP. Your Copilot Studio agent should call it as a tool during the conversation and get the result back."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "A flow can be added as a tool to a Copilot Studio agent if it's in a solution and contains the When an agent calls the flow trigger and the Respond to the agent action. Flows created in Power Automate don't automatically show up on the Copilot Studio Flows page – you manage them there only after converting them to agent flows. A topic alone wouldn't be enough: topics are optimized for conversations, while the business logic lives in the flow.",
  "why": [
   "Copilot Studio agents call solution flows with the agent trigger as tools.",
   "Agent Builder calls any Power Automate flow as a tool.",
   "The flow must be outside a solution for this."
  ],
  "reviewReason": null
 },
 "maker-tool-204": {
  "product": "Copilot Studio",
  "question": "What's the best way to handle this case?",
  "clues": [
   "An internal agent should answer questions about product data from several Dataverse tables – while showing each person only content they can access themselves."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "In Copilot Studio you add Dataverse as a knowledge source; it uses the agent users' Microsoft Entra ID authentication, so each person only sees content they're allowed to access. With generative orchestration the number of Dataverse sources isn't limited; with classic orchestration it's two sources with up to 15 tables each. Deliberately without Copilot would be unnecessary here – permissions are preserved.",
  "why": [
   "Dataverse knowledge in Copilot Studio respects users' permissions.",
   "Dataverse knowledge shows all users the data with the maker's permissions.",
   "Dataverse can never be connected as a knowledge source."
  ],
  "reviewReason": null
 },
 "maker-tool-205": {
  "product": "Copilot Studio",
  "question": "What's the best way to handle this case?",
  "clues": [
   "For complex complaints, a customer service agent should hand off to human service staff in Omnichannel for Customer Service – including the conversation history and collected variables for routing."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "Copilot Studio hands conversations to an engagement hub via the Escalate system topic or a Transfer conversation node; the history and context variables such as va_LastTopic go along so routing works. Without a connected engagement hub, by contrast, Escalate would only show a message. Such sessions appear as escalated in analytics.",
  "why": [
   "Copilot Studio transfers conversations with context to an engagement hub.",
   "Agent Builder forwards conversations directly to Omnichannel.",
   "Copilot Chat automatically hands off to customer service."
  ],
  "reviewReason": null
 },
 "maker-tool-206": {
  "product": "Copilot Studio",
  "question": "What's the best way to handle this case?",
  "clues": [
   "The sales team wants to use an agent in its own Teams channel via @mention. A suitable agent has already been approved by the admin team in the Built for your org section, and its maker has enabled Users can add this agent to a team."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in a Microsoft 365 app",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent or workflow)",
   "Existing agent",
   "Deliberately without Copilot"
  ],
  "explanation": "If adding to a team is allowed for an approved agent, the team installs it from the Teams app store and adds it to the channel; after that, all members can @mention it and see its responses. A new agent in Copilot Studio would duplicate the same function and need admin approval again. Important: the agent must stay shared with everyone in the organization, or permission errors may occur.",
  "why": [
   "The approved agent can be added directly to a team.",
   "Every Teams channel needs its own agent.",
   "Agents from Built for your org can't be used in channels."
  ],
  "reviewReason": null
 },
 "admin-rcd-001": {
  "product": "SharePoint Advanced Management",
  "question": "Who am I?",
  "clues": [
   "I'm a site-level setting and I don't change a single permission.",
   "While site owners review their sharing, I keep content out of organization-wide search and Copilot responses.",
   "People who already have access can still open the files directly – but the Copilot button and AI actions disappear from the site.",
   "On sites with more than 500,000 items, it can take over a week until I take full effect."
  ],
  "answers": [
   "Restricted Content Discovery",
   "Restricted SharePoint Search",
   "Restricted Access Control",
   "Site Access Review"
  ],
  "explanation": "Restricted Content Discovery is a site setting from SharePoint Advanced Management meant as a temporary measure: the site's content no longer shows up in organization-wide search or in Copilot, but permissions stay unchanged. Restricted Access Control, by contrast, would limit access itself to members of specific groups. Restricted SharePoint Search works with an allow list and can no longer be newly enabled since the end of July 2026.",
  "why": [
   "I control discoverability, not access – and I'm meant for the duration of a review.",
   "I lock everyone who isn't in a group out of the site.",
   "I work with a list of at most 100 allowed sites."
  ],
  "reviewReason": null
 },
 "admin-dagreports-001": {
  "product": "SharePoint Advanced Management",
  "question": "Who am I?",
  "clues": [
   "I make visible where too much is shared in SharePoint – I don't change anything myself.",
   "My snapshots show you the permission structure across all SharePoint and OneDrive sites.",
   "My activity reports cover the last 28 days, for example new sharing links or sharing with 'Everyone except external users'.",
   "You'll find me in the SharePoint admin center under Reports."
  ],
  "answers": [
   "Data access governance reports",
   "Data risk assessment in DSPM for AI",
   "Copilot usage report",
   "Change history report"
  ],
  "explanation": "The data access governance reports from SharePoint Advanced Management combine snapshots (such as site permissions or sensitivity labels on files) with activity reports covering the last 28 days on sharing links and 'Everyone except external users'. The data risk assessment in DSPM for AI, by contrast, checks only the 100 most-used sites by default. The change history report only helps afterwards, to find the cause of a permission change.",
  "why": [
   "I deliver snapshots and 28-day activity reports on sharing in the SharePoint admin center.",
   "I automatically assess only the top 100 sites every week.",
   "I measure how many users actively use Copilot."
  ],
  "reviewReason": null
 },
 "admin-sitelifecycle-001": {
  "product": "SharePoint Advanced Management",
  "question": "Who am I?",
  "clues": [
   "I make sure sites don't simply get forgotten.",
   "I know three policy types: ownership, inactivity and regular attestation.",
   "I contact site owners with actionable Outlook messages and can run in simulation mode first.",
   "If nobody responds, I set the site to read-only or archive it – I never delete it directly."
  ],
  "answers": [
   "Site lifecycle management",
   "Retention policy in Microsoft Purview",
   "Restricted Content Discovery",
   "Data access governance reports"
  ],
  "explanation": "Site lifecycle management in SharePoint Advanced Management automates ownership, inactive site and attestation policies and, after several unanswered notifications, can set sites to read-only or archive them. This shrinks the pool of orphaned content that Copilot would otherwise draw on. A Purview retention policy, by contrast, would retain or delete content after a set period without asking any owners.",
  "why": [
   "I automate ownership, inactivity and attestation checks with notifications and enforcement.",
   "I delete content on a schedule after a retention period.",
   "I only hide sites from Copilot and search."
  ],
  "reviewReason": null
 },
 "admin-semanticindex-001": {
  "product": "Semantic index",
  "question": "Who am I?",
  "clues": [
   "I work invisibly in the background and need no activation by admins.",
   "I understand meaning rather than just exact words – thanks to vectors.",
   "At tenant level I'm built from text-based SharePoint files, but I only show what the user can already access.",
   "You can't turn me off; if you hide a site from search results, it disappears from Microsoft Search and from me at the same time."
  ],
  "answers": [
   "Semantic index",
   "Copilot connector",
   "Restricted SharePoint Search",
   "Item insights"
  ],
  "explanation": "The semantic index is built automatically by Microsoft, can't be disabled and respects the user's permissions on every query. The only way to exclude a site is setting 'Allow this site to appear in search results' to No – which always affects Microsoft Search and the index at the same time. A Copilot connector, by contrast, would bring additional external content into Microsoft Graph.",
  "why": [
   "I'm an automatically built vector index that respects permissions and can't be turned off.",
   "I bring data from third-party systems into Microsoft Graph.",
   "I limit Copilot to a list of allowed sites."
  ],
  "reviewReason": null
 },
 "admin-commcompliance-001": {
  "product": "Microsoft Purview",
  "question": "Who am I?",
  "clues": [
   "I pay attention to how people in your organization communicate – including with AI.",
   "Harassment, threats or confidential info in prompts and responses catch my eye.",
   "I pseudonymize usernames by default, and reviewers must be explicitly assigned.",
   "I have a dedicated template for Copilot: 'Detect Microsoft Copilot interactions'."
  ],
  "answers": [
   "Communication Compliance",
   "Insider Risk Management",
   "Audit (Standard)",
   "Data Loss Prevention"
  ],
  "explanation": "Communication Compliance in Microsoft Purview analyzes prompts and responses for inappropriate or risky content and offers the 'Detect Microsoft Copilot interactions' template for it; for Microsoft 365 Copilot there's no pay-as-you-go charge. Matches go to assigned reviewers for handling. DLP, by contrast, would block prompts with sensitive data but doesn't investigate conduct violations such as harassment.",
  "why": [
   "I detect conduct and policy violations in prompts and responses and route them to reviewers.",
   "I block prompts in real time before Copilot answers.",
   "I only log who used Copilot and when."
  ],
  "reviewReason": null
 },
 "admin-insiderrisk-001": {
  "product": "Microsoft Purview",
  "question": "Who am I?",
  "clues": [
   "I deal with risks that come from inside – not with outside attackers.",
   "I connect many signals and assess the risk of individual users.",
   "My 'Risky AI usage' template detects things like prompt injection attempts and access to protected material.",
   "My insights on AI risks also flow into Microsoft Defender XDR."
  ],
  "answers": [
   "Insider Risk Management",
   "Communication Compliance",
   "Data Loss Prevention",
   "Microsoft Defender for Cloud Apps"
  ],
  "explanation": "Insider Risk Management uses the 'Risky AI usage' template to detect risky AI use such as prompt injection or access to protected material and factors it into the risk of individual users; the signals also appear in Defender XDR. Communication Compliance, by contrast, checks message content for conduct violations without calculating user risk. DLP blocks sensitive data but doesn't assess behavior over time.",
  "why": [
   "I turn AI signals into a user risk score – with a dedicated template for risky AI usage.",
   "I only check messages for harassment and threats.",
   "I block sensitive data directly in the prompt."
  ],
  "reviewReason": null
 },
 "admin-dspmai-001": {
  "product": "Microsoft Purview",
  "question": "Who am I?",
  "clues": [
   "I'm the central entry point for making AI use visible and secure.",
   "With me you activate preconfigured policies in one click – results appear after 24 hours at the earliest.",
   "Without any action from you, I check the 100 most-used SharePoint sites for potential oversharing every week.",
   "In my activity explorer you can even see the web search terms Copilot used."
  ],
  "answers": [
   "DSPM for AI",
   "Data access governance reports",
   "Compliance Manager",
   "Copilot Analytics"
  ],
  "explanation": "DSPM for AI (Data Security Posture Management for AI) brings together one-click policies, reports, the activity explorer and data risk assessments in Microsoft Purview; the default assessment runs weekly for the 100 most-used SharePoint sites. This version is now marked 'classic' and is being replaced by the new DSPM experience. Data access governance reports also show oversharing, but purely from a SharePoint perspective and without AI interactions.",
  "why": [
   "I'm Purview's central place for AI insights, one-click policies and weekly data risk assessments.",
   "I only assess compliance against regulatory templates.",
   "I measure Copilot adoption per department."
  ],
  "reviewReason": null
 },
 "admin-aisecdashboard-001": {
  "product": "Microsoft Security Dashboard for AI",
  "question": "Who am I?",
  "clues": [
   "I'm aimed at CISOs and AI risk leaders.",
   "I bring together signals from Microsoft Defender, Microsoft Entra and Microsoft Purview in one view.",
   "I see not only Copilot but also Copilot Studio agents, Foundry apps and unmanaged shadow AI.",
   "You reach me at ai.security.microsoft.com – currently in preview and without a dedicated role."
  ],
  "answers": [
   "Microsoft Security Dashboard for AI",
   "Copilot security dashboard in the Microsoft 365 admin center",
   "DSPM for AI",
   "Copilot Analytics"
  ],
  "explanation": "The Microsoft Security Dashboard for AI (in preview) offers a cross-product view of AI risk from Defender, Entra and Purview – including agents, Foundry apps and unmanaged AI – and uses existing permissions. The Copilot security dashboard in the Microsoft 365 admin center, by contrast, focuses on data protection, oversharing and compliance for Microsoft Copilot and is meant for day-to-day Copilot data governance.",
  "why": [
   "I'm the cross-product AI risk view built from Defender, Entra and Purview.",
   "I show only Purview signals about Microsoft Copilot.",
   "I measure Copilot usage and business value."
  ],
  "reviewReason": null
 },
 "admin-alarm-rss-001": {
  "product": "SharePoint Advanced Management",
  "question": "Governance alert: What's the real problem here?",
  "clues": [
   "The project team wants to roll out Copilot in December 2026 and, as protection against oversharing, turn on Restricted SharePoint Search with an allow list of the 100 most important sites."
  ],
  "answers": [
   "A retiring tool: Restricted SharePoint Search can't be newly enabled since July 31, 2026 – rely on Restricted Content Discovery and real cleanup",
   "The allow list is too small – with 500 sites the protection would be complete",
   "Restricted SharePoint Search permanently removes users' permissions – that disrupts operations",
   "No problem – Restricted SharePoint Search is a security boundary and the recommended long-term solution"
  ],
  "explanation": "Restricted SharePoint Search is being retired: new enablement has been blocked since July 31, 2026, and Microsoft points to Restricted Content Discovery instead. RSS was also never a security boundary – recently used or directly shared content still appears – and it's limited to 100 sites. A bigger allow list wouldn't solve anything; the lasting fix is cleanup with SharePoint Advanced Management and protection with Microsoft Purview.",
  "why": [
   "RSS is a retiring stopgap with no security boundary; its successor is Restricted Content Discovery.",
   "More sites on the allow list would close the gap.",
   "RSS changes users' SharePoint permissions."
  ],
  "reviewReason": null
 },
 "admin-alarm-audittext-001": {
  "product": "Microsoft Purview",
  "question": "Governance alert: What's the real problem here?",
  "clues": [
   "The compliance team reports: 'Purview Audit is broken – we see Copilot interactions with time, app and files used, but the prompt text is nowhere to be found.'"
  ],
  "answers": [
   "Not broken: audit records don't contain prompt text – use eDiscovery or DSPM for AI for that",
   "Audit isn't turned on – otherwise the prompt text would be in the record",
   "Prompt text first requires a retention policy of at least one year",
   "Copilot never stores prompts – they can't be retrieved anywhere"
  ],
  "explanation": "Purview Audit logs Copilot interactions automatically – who, when, where and which resources were used – but not the text of prompts and responses. That text sits in a hidden folder in the user's mailbox and can be viewed through eDiscovery or the activity explorer in DSPM for AI. The idea that prompts aren't stored at all is wrong: you can even manage them specifically with a retention policy.",
  "why": [
   "Audit provides metadata; eDiscovery or DSPM for AI show the text.",
   "Only once audit is turned on is the prompt text written to the log.",
   "Prompts only exist during the active session."
  ],
  "reviewReason": null
 },
 "admin-alarm-extract-001": {
  "product": "Microsoft Purview",
  "question": "Governance alert: What's the real problem here?",
  "clues": [
   "After the rollout, employees complain: for documents labeled 'Confidential – Read only', Copilot doesn't summarize anything and only shows a link. When such a document is open, Copilot can't be used in the app."
  ],
  "answers": [
   "Not a bug: the label encrypts without the EXTRACT (copy) right – Copilot respects that",
   "Users are missing an add-on license for encrypted content",
   "The semantic index hasn't processed these documents yet",
   "Restricted Content Discovery is active for the site"
  ],
  "explanation": "For encrypted content, users need the EXTRACT usage right (shown as 'Copy and extract content' in the Purview portal) in addition to VIEW for Copilot to return text from it. Without EXTRACT, Copilot only provides a link, and Copilot isn't available in the open document. Restricted Content Discovery, by contrast, would keep the file out of Copilot results altogether – there wouldn't even be a link.",
  "why": [
   "Without the EXTRACT right, Copilot returns only a link instead of a summary.",
   "Encrypted documents need their own Copilot license.",
   "New documents take weeks before Copilot can see them."
  ],
  "reviewReason": null
 },
 "admin-decide-rcdrac-001": {
  "product": "SharePoint Advanced Management",
  "question": "Make a choice: Limit discoverability or block access?",
  "clues": [
   "An HR site is broadly shared. During the review, its content should no longer appear in Copilot responses or organization-wide search.",
   "People who currently work directly in the site via links should be able to keep working undisturbed."
  ],
  "answers": [
   "Restricted Content Discovery for the site",
   "Restricted Access Control with an HR security group",
   "Have the site manually deleted from the semantic index",
   "Remove the Copilot license from all users until the review is done"
  ],
  "explanation": "Restricted Content Discovery limits discoverability in Copilot and organization-wide search without changing permissions – direct access remains. Restricted Access Control, by contrast, limits access itself to members of the specified groups; everyone else would be locked out even via their links. Removing licenses would only hide the problem instead of solving it.",
  "why": [
   "The requirement is less discoverability, not fewer access rights.",
   "Only blocking access stops Copilot from finding the content.",
   "The semantic index can be cleared selectively per site."
  ],
  "reviewReason": null
 },
 "admin-decide-websearch-001": {
  "product": "Copilot Controls (Copilot Control System)",
  "question": "Make a choice: Which web search setting fits?",
  "clues": [
   "Legal demands: no web content in Work mode of Microsoft Copilot – web search is fine in Web mode and in Copilot Chat.",
   "The research team asks whether Researcher will still be able to search the web afterwards."
  ],
  "answers": [
   "Set 'Allow web search in Copilot' to 'Disabled in Work mode, enabled in Web mode and Copilot Chat' – and tell the team that Researcher and Cowork then have no web search",
   "Choose the same option – Researcher keeps web search through its own toggle",
   "Disable 'additional optional connected experiences' – that only affects web search",
   "Leave the policy unconfigured and ask users to turn off the web toggle themselves"
  ],
  "explanation": "The 'Allow web search in Copilot' policy in Cloud Policy service offers exactly the option 'Disabled in Microsoft Copilot Work mode; Enabled in Web mode and Copilot Chat'. According to the documentation, though, this also disables web search in Researcher and Cowork – you need to tell the team openly. Turning off optional connected experiences, by contrast, would restrict many other Microsoft 365 features, and a voluntary user toggle doesn't enforce a binding requirement.",
  "why": [
   "The matching option meets the requirement but takes web search away from Researcher and Cowork.",
   "Researcher ignores the admin policy thanks to its own toggle.",
   "Connected experiences only affect Copilot web search."
  ],
  "reviewReason": null
 },
 "admin-nba-dagreview-001": {
  "product": "SharePoint Advanced Management",
  "question": "What's the most sensible next step?",
  "clues": [
   "The 'Site permissions across your organization' report shows 40 sites shared with 'Everyone except external users'. Site owners know their content best, and operations should be disrupted as little as possible."
  ],
  "answers": [
   "Start a site access review so owners check and adjust their permissions",
   "Delete all 40 sites immediately",
   "Turn on Restricted SharePoint Search with an allow list",
   "Rerun the report monthly and do nothing for now"
  ],
  "explanation": "For collaborative remediation, the documentation recommends a site access review: site owners check and update permissions themselves, balancing security and productivity. For urgent cases with highly sensitive content, Restricted Access Control would be the immediate action. Deleting sites or just keeping watch would either destroy work or leave the risk in place.",
  "why": [
   "Involving owners is the intended route to low-disruption cleanup.",
   "Only immediate deletion reliably removes the risk.",
   "Only after a month of observation is there enough data to act."
  ],
  "reviewReason": null
 },
 "admin-nba-blueprint-001": {
  "product": "Oversharing",
  "question": "What's the most sensible next step?",
  "clues": [
   "You're starting the Copilot rollout following the 'Secure and Govern Microsoft 365 Copilot' blueprint. There's no overview yet of which sites and content are especially risky."
  ],
  "answers": [
   "Identify high-risk sites and content, then apply interim Copilot protections",
   "First fill in Compliance Manager templates for AI regulations",
   "License Copilot broadly and wait for feedback",
   "Immediately hide all sites with Restricted Content Discovery"
  ],
  "explanation": "The blueprint starts with the 'Remediate oversharing' pillar: identify high-risk sites and content, apply interim Copilot protections and then fix access and permissions – so exposure drops even before cleanup is complete. AI regulations only come in the third pillar. Hiding all sites across the board, by contrast, would deprive Copilot of a lot of useful knowledge instead of reducing risk in a targeted way.",
  "why": [
   "First know where the risk is, then contain it in a targeted way.",
   "Regulatory templates always come before cleanup.",
   "A broad rollout uncovers risks fastest."
  ],
  "reviewReason": null
 },
 "admin-odd-copilotdlp-001": {
  "product": "Microsoft Purview",
  "question": "Odd one out: What can DLP for Copilot NOT do?",
  "clues": [
   "You're planning a DLP policy for the 'Microsoft Copilot, Copilot Chat and Copilot Cowork' location. Three of these options exist there, one doesn't."
  ],
  "answers": [
   "Inspect the content of files users upload directly into the prompt",
   "Block prompts containing sensitive information types",
   "Prevent web search when the prompt contains sensitive information types",
   "Exclude files and emails with specific sensitivity labels from processing"
  ],
  "explanation": "DLP for Copilot can block prompts with sensitive information types, prevent web search for such prompts and exclude labeled files and emails from processing. However, DLP can't scan files uploaded directly into the prompt – only the typed prompt text is checked. Factor this gap into your risk assessment rather than relying on DLP alone.",
  "why": [
   "DLP doesn't scan uploaded files, only the prompt text.",
   "DLP can't influence Copilot's web search.",
   "Labels can only be enforced through encryption, not through DLP."
  ],
  "reviewReason": null
 },
 "admin-myth-containerlabel-001": {
  "product": "Microsoft Purview",
  "question": "Myth or fact?",
  "clues": [
   "'A sensitivity label on a team isn't inherited by its files and channel messages – when Copilot Chat summarizes channel messages from a team labeled Confidential, it doesn't display a label for them.'"
  ],
  "answers": [
   "Myth",
   "Fact"
  ],
  "explanation": "That's true: according to the Purview documentation, labels on containers such as Teams, SharePoint sites or groups aren't inherited by the items inside them, so Copilot shows no label for such channel messages and doesn't pass one on to new content. A common misconception is that the container label automatically protects everything inside. If you want to protect individual files, you have to label them yourself.",
  "why": [
   "Container labels protect the container, not the individual items.",
   "Container labels are automatically copied to all content after 24 hours.",
   "Copilot always reads and displays the label of the parent site."
  ],
  "reviewReason": null
 },
 "admin-myth-bingquery-001": {
  "product": "Privacy",
  "question": "Myth or fact?",
  "clues": [
   "'The Bing search queries that Copilot Chat derives from prompts consist of just a few words and aren't linked to the account or the organization.'"
  ],
  "answers": [
   "Myth",
   "Fact"
  ],
  "explanation": "According to Microsoft Support, the Bing queries triggered by Copilot Chat consist of a few words derived from the prompt and aren't linked to the account or organization. Prompts, these search queries and responses are still logged, so IT can view them with search and audit tools. So it would be wrong to assume the full prompt plus the user account is sent to Bing.",
  "why": [
   "Bing only receives short search terms that aren't tied to anyone.",
   "Bing receives the full prompt including the username.",
   "Search queries aren't logged anywhere."
  ],
  "reviewReason": null
 },
 "admin-usecase-teamsmeeting-001": {
  "product": "Copilot in Teams",
  "question": "Which setting fits best?",
  "clues": [
   "Leadership wants to use Copilot in confidential Teams meetings for notes and tasks – but without a transcript or recording being created."
  ],
  "answers": [
   "Copilot meeting option 'Only during the meeting'",
   "Copilot option 'During and after the meeting' with transcription",
   "Turn Copilot off for these meetings",
   "Turn on transcription and delete the transcript after the meeting"
  ],
  "explanation": "With 'Only during the meeting', Copilot creates notes and tasks live without a transcript or recording; after the meeting ends, Copilot isn't available in the recap. Important for admins: depending on Purview retention policies, prompts and responses may still be retained and discoverable via eDiscovery. Turning Copilot off completely would, by contrast, prevent exactly the support that's wanted.",
  "why": [
   "Copilot works live during the meeting – without a transcript.",
   "Copilot only works in meetings with a saved transcript.",
   "Without a transcript there's nothing Purview could retain."
  ],
  "reviewReason": null
 },
 "admin-usecase-externalmail-001": {
  "product": "Microsoft Purview",
  "question": "Which control fits best?",
  "clues": [
   "The security team fears that external emails contain hidden instructions (prompt injection). Copilot should rely only on internal sources – but users should still be able to read their emails."
  ],
  "answers": [
   "DLP policy for Copilot with the condition 'Email is received from external users'",
   "Transport rule that moves external emails to quarantine",
   "'External' sensitivity label with encryption on all incoming emails",
   "Restricted Content Discovery for the mailboxes"
  ],
  "explanation": "The DLP condition 'Email is received from > External users' (in preview) excludes emails from senders outside the accepted domains from grounding, summarization and citations in Copilot – the user's access to the email itself is unaffected. Only sender metadata is evaluated, not the content. A quarantine transport rule, by contrast, would block delivery itself, and Restricted Content Discovery only applies to SharePoint sites.",
  "why": [
   "The exclusion affects only Copilot, not the mailbox.",
   "Only quarantine reliably prevents prompt injection.",
   "Encryption removes hidden instructions from emails."
  ],
  "reviewReason": null
 },
 "admin-tool-connector-001": {
  "product": "Microsoft 365 admin center",
  "question": "Where do you start?",
  "clues": [
   "A connector brings data from an external source into Copilot Chat. Copilot doesn't recognize its sensitivity labels and encryption there – until this is clarified, the source should be switched off for users."
  ],
  "answers": [
   "Microsoft 365 admin center – settings and licenses",
   "Copilot usage report / Copilot Analytics",
   "Power Platform admin center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "No admin action – enablement"
  ],
  "explanation": "Copilot Chat doesn't recognize sensitivity labels and encryption on data that comes from external sources via plugins or connectors. According to the Purview documentation, you turn off such plugins for users in the Microsoft 365 admin center and disconnect the connector connection. A Purview policy wouldn't help here because the labels on this data aren't recognized at all.",
  "why": [
   "Plugins and connectors are turned off in the Microsoft 365 admin center.",
   "Purview recognizes external labels and blocks them automatically.",
   "SharePoint Advanced Management controls all Copilot data sources."
  ],
  "reviewReason": null
 },
 "admin-tool-usagetrend-001": {
  "product": "Copilot usage report",
  "question": "Where do you start?",
  "clues": [
   "Leadership wants to see monthly how Copilot usage and license utilization are developing in order to reallocate licenses – without evaluating individuals. A colleague suggests analyzing audit logs for this."
  ],
  "answers": [
   "Microsoft 365 admin center – settings and licenses",
   "Copilot usage report / Copilot Analytics",
   "Power Platform admin center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "No admin action – enablement"
  ],
  "explanation": "The adoption guidance for IT admins recommends tracking usage and licenses over time and deriving license and enablement decisions from that, without evaluating individuals – that's what the Copilot usage report and Copilot Analytics are made for. Audit logs in Purview, by contrast, serve security and compliance; usage numbers built from them can differ from the official reports.",
  "why": [
   "Usage and license trends come from the Copilot reports, not the audit log.",
   "Audit logs are the official source for usage numbers.",
   "License decisions are made in the Power Platform admin center."
  ],
  "reviewReason": null
 },
 "admin-tool-promptdlp-001": {
  "product": "Microsoft Purview",
  "question": "Where do you start?",
  "clues": [
   "Employees paste credit card numbers into Copilot prompts. In such cases Copilot shouldn't answer and shouldn't use the data for grounding or web search."
  ],
  "answers": [
   "Microsoft 365 admin center – settings and licenses",
   "Copilot usage report / Copilot Analytics",
   "Power Platform admin center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "No admin action – enablement"
  ],
  "explanation": "Data Loss Prevention in Microsoft Purview protects Copilot interactions by detecting sensitive information in the prompt and preventing Copilot or agents from responding, grounding or searching the web. Simply turning off web search in the Copilot settings, by contrast, wouldn't stop the response to the sensitive prompt.",
  "why": [
   "DLP for Copilot detects sensitive data in the prompt and blocks processing.",
   "Prompts can only be controlled by removing licenses.",
   "SharePoint Advanced Management checks prompt content."
  ],
  "reviewReason": null
 },
 "admin-tool-departinguser-001": {
  "product": "Microsoft Purview",
  "question": "Where do you start?",
  "clues": [
   "An employee is leaving the company and her account will be deleted. Legal requires that her Copilot prompts and responses remain discoverable for an ongoing case."
  ],
  "answers": [
   "Microsoft 365 admin center – settings and licenses",
   "Copilot usage report / Copilot Analytics",
   "Power Platform admin center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "No admin action – enablement"
  ],
  "explanation": "Copilot interactions are stored in a hidden folder in the Exchange mailbox. If the account is deleted, they move to an inactive mailbox, remain subject to the retention policies previously applied and can be searched with eDiscovery – both of which you control in Microsoft Purview. A license change in the Microsoft 365 admin center, by contrast, wouldn't secure the data for the case.",
  "why": [
   "Retention and eDiscovery for Copilot interactions run through Purview.",
   "Copilot prompts are stored in SharePoint and backed up there.",
   "A license that stays assigned secures the data automatically."
  ],
  "reviewReason": null
 },
 "admin-tool-rac-001": {
  "product": "SharePoint Advanced Management",
  "question": "Where do you start?",
  "clues": [
   "The research department's site has folders with broken inheritance and old sharing links. Regardless of that, only members of the research group should be able to access the site – including through Copilot."
  ],
  "answers": [
   "Microsoft 365 admin center – settings and licenses",
   "Copilot usage report / Copilot Analytics",
   "Power Platform admin center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "No admin action – enablement"
  ],
  "explanation": "Restricted Access Control (RAC) from SharePoint Advanced Management is set at site level: even if individual files or folders are overshared, only users in the allowed groups get access, and Copilot honors the policy. A Purview DLP policy, by contrast, would only restrict processing by Copilot, not access to the site.",
  "why": [
   "RAC limits site access to groups – and Copilot respects it.",
   "Purview labels automatically replace old sharing links.",
   "No restriction is possible without cleaning up every single folder."
  ],
  "reviewReason": null
 },
 "admin-tool-webtoggle-001": {
  "product": "Enablement",
  "question": "Where do you start?",
  "clues": [
   "A user reports that Copilot Chat no longer delivers current web info. The organization allows web search; in conversation it turns out he changed something in the personalization settings."
  ],
  "answers": [
   "Microsoft 365 admin center – settings and licenses",
   "Copilot usage report / Copilot Analytics",
   "Power Platform admin center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "No admin action – enablement"
  ],
  "explanation": "If the organization allows web search, every user can turn it on or off themselves in Copilot Chat under Settings > Personalization > Advanced. Here it's enough to show the user this toggle – no admin action is needed. Only if the organization had disabled web search would the policy need adjusting.",
  "why": [
   "The user turned off his own web search toggle.",
   "Web search must be enabled per user in the admin center.",
   "The user's Copilot license has expired."
  ],
  "reviewReason": null
 },
 "admin-copilotdashboard-201": {
  "product": "Copilot Analytics",
  "question": "Who am I?",
  "clues": [
   "I help leaders make the value of AI in everyday work visible.",
   "I organize my metrics into readiness, adoption, impact and sentiment.",
   "I estimate how many hours Copilot assisted and, by default, convert them into a value at 72 US dollars per hour.",
   "Nobody needs a paid Viva Insights license or a Copilot license to view me."
  ],
  "answers": [
   "Microsoft Copilot Dashboard (Viva Insights)",
   "Copilot usage report",
   "AI Adoption Score",
   "Copilot readiness report"
  ],
  "explanation": "The Copilot Dashboard in Viva Insights covers readiness, adoption, impact and sentiment and uses 'Copilot assisted hours' to estimate assisted time and its monetary value (the hourly rate can be adjusted). Viewing it requires neither a paid Viva Insights license nor a Copilot license, but which features appear depends on the number of assigned licenses. The Copilot usage report in the admin center, by contrast, shows active and licensed users but no impact estimate.",
  "why": [
   "Only the Copilot Dashboard combines usage with impact and sentiment data and estimates assisted hours.",
   "The usage report delivers the same monetary values, it just lives in the admin center instead of Viva Insights.",
   "The AI Adoption Score converts active Copilot days directly into money saved."
  ],
  "reviewReason": null
 },
 "admin-advancedreporting-201": {
  "product": "Copilot Analytics",
  "question": "Who am I?",
  "clues": [
   "I'm meant for questions a standard report can't answer.",
   "I offer preconfigured Power BI templates and more than 100 Copilot metrics.",
   "If you upload business data such as deal sizes or ticket resolution times, I relate it to Copilot usage.",
   "Only people with the Insights Analyst role can set up custom queries in me."
  ],
  "answers": [
   "Agent Dashboard",
   "Advanced Reporting in Viva Insights",
   "Microsoft Copilot Dashboard",
   "Copilot usage report"
  ],
  "explanation": "Advanced Reporting in Viva Insights is part of Copilot Analytics and offers preconfigured Power BI templates, more than 100 Copilot metrics and the upload of business data, for example for the Copilot business impact report. Only the Insights Analyst role can set up custom queries. The Copilot Dashboard, by contrast, delivers ready-made insights but no freely customizable queries with your own business metrics.",
  "why": [
   "Advanced Reporting combines freely selectable Copilot metrics with uploaded business data.",
   "The Copilot Dashboard lets every manager build any custom Power BI query.",
   "The usage report imports business metrics directly from the CRM."
  ],
  "reviewReason": null
 },
 "admin-consumptiondashboard-201": {
  "product": "Copilot Analytics",
  "question": "Who am I?",
  "clues": [
   "I care less about how often someone uses Copilot and more about what it costs.",
   "I show how Copilot Credits are consumed across agents, services and users.",
   "I make visible which teams drive consumption.",
   "I warn you about users and spending policies that are about to hit their limit."
  ],
  "answers": [
   "AI Adoption Score",
   "Copilot readiness report",
   "Consumption Dashboard",
   "Agent Dashboard"
  ],
  "explanation": "The Consumption Dashboard in Copilot Analytics shows how Copilot Credits are consumed across agents, services and users and highlights users and spending policies nearing their limits. Insights Analysts with global access, managers and Global Admins can access it. The Agent Dashboard, by contrast, shows how agents are used and adopted – not primarily the costs.",
  "why": [
   "The Consumption Dashboard focuses on Copilot Credit consumption and approaching spending limits.",
   "The Agent Dashboard is the central place to monitor spending limits per user.",
   "The readiness report shows which teams consume the most credits."
  ],
  "reviewReason": null
 },
 "admin-champions-201": {
  "product": "Copilot Champions",
  "question": "Who am I?",
  "clues": [
   "I'm neither a tool nor a setting in the admin center.",
   "I combine technical know-how with people skills.",
   "I take pressure off the core project team and give feedback to the project team and sponsors.",
   "Microsoft offers me my own community with access to experts – and I don't need a computer science degree for it."
  ],
  "answers": [
   "AI Administrator",
   "Copilot Success Kit",
   "Helpdesk",
   "Copilot Champions"
  ],
  "explanation": "Champions drive engagement and change by combining technical know-how with people skills, supporting their peers and giving feedback to the project team. Through the Microsoft Champions Community they get access to experts and materials; no computer science degree is required. The AI Administrator, by contrast, is an admin role for settings – not a network of advocates within the teams.",
  "why": [
   "Champions are people who drive adoption in their teams and take pressure off the project team.",
   "The AI Administrator automatically takes on this task once it has Copilot permissions.",
   "The Success Kit is a community with direct access to Microsoft experts."
  ],
  "reviewReason": null
 },
 "admin-successkit-201": {
  "product": "Copilot Success Kit",
  "question": "Who am I?",
  "clues": [
   "I'm a downloadable package, not a portal.",
   "For IT pros, I include a technical readiness guide.",
   "For enablement, I bring a User Enablement Guide and an adoption planning checklist.",
   "I even include a license allocation guide."
  ],
  "answers": [
   "Copilot Success Kit",
   "Agent Success Kit",
   "Microsoft Scenario Library",
   "Copilot Prompt Gallery"
  ],
  "explanation": "The Copilot Success Kit on adoption.microsoft.com bundles resources by role: the Technical Readiness Guide and license allocation guide for IT, the User Enablement Guide and adoption planning checklist for enablement. The Agent Success Kit, by contrast, focuses on preparing for agents. The Scenario Library is an interactive collection of use cases, not a rollout package.",
  "why": [
   "The Success Kit combines guides for technical readiness, enablement, adoption planning and license allocation.",
   "The Agent Success Kit is the only place with a license allocation guide.",
   "The Prompt Gallery contains the adoption planning checklist."
  ],
  "reviewReason": null
 },
 "admin-scenariolibrary-201": {
  "product": "Microsoft Scenario Library",
  "question": "Who am I?",
  "clues": [
   "I provide inspiration rather than settings.",
   "You browse me by function – such as finance, human resources or legal.",
   "Industries such as healthcare, manufacturing or government have their own sections in me.",
   "For download, I offer functional scenario kits and 'day in the life' guides."
  ],
  "answers": [
   "Microsoft Copilot Dashboard",
   "Microsoft Scenario Library",
   "Copilot Prompt Gallery",
   "Copilot Success Kit"
  ],
  "explanation": "The Microsoft Scenario Library on adoption.microsoft.com helps translate AI into concrete business scenarios: you filter by function or industry and download scenario kits, scenario guides and 'day in the life' guides. The Prompt Gallery, by contrast, offers individual ready-to-use prompts but no worked-out scenarios per industry.",
  "why": [
   "The Scenario Library organizes AI scenarios by function and industry and offers downloads for them.",
   "The Prompt Gallery is organized by industries such as manufacturing or healthcare.",
   "The Copilot Dashboard suggests suitable scenarios per industry."
  ],
  "reviewReason": null
 },
 "admin-envrouting-201": {
  "product": "Power Platform admin center",
  "question": "Who am I?",
  "clues": [
   "I'm a premium governance feature in the Power Platform admin center.",
   "I make sure makers no longer all build in the default environment.",
   "Thanks to me, anyone who opens Copilot Studio, Power Apps or Power Automate lands in their own developer environment.",
   "My environments are managed and initially allow sharing with at most five individuals, without security groups."
  ],
  "answers": [
   "Data policies (DLP)",
   "Agent registry",
   "Environment routing",
   "Environment groups"
  ],
  "explanation": "Environment routing automatically directs new or existing makers who open Copilot Studio, Power Apps or Power Automate into a personal, managed developer environment instead of the default environment. It comes preconfigured with sharing limits (no security groups, five people) and can be assigned directly to an environment group. Environment groups alone organize and govern environments, but they don't send anyone into their own workspace automatically.",
  "why": [
   "Environment routing automatically sends makers into their own managed developer environments.",
   "Environment groups automatically create a separate environment for every maker.",
   "Data policies determine which environment a maker lands in."
  ],
  "reviewReason": null
 },
 "admin-agent365-201": {
  "product": "Agent 365",
  "question": "Who am I?",
  "clues": [
   "I'm a platform for keeping track of AI agents, not a single report.",
   "I rest on four pillars: management, governance, security and business value.",
   "I show agents from Microsoft, from partners and from your own teams – including ones built on other platforms.",
   "I'm licensed per user; at least one person needs a qualifying license before I can be enabled."
  ],
  "answers": [
   "Copilot Studio",
   "Microsoft Purview",
   "Agent Store",
   "Microsoft Agent 365"
  ],
  "explanation": "Microsoft Agent 365 provides a shared view of all agents in the organization – whether from Microsoft, partners or your own teams – and rests on management, governance, security and business value. It's licensed per user; at least one user needs a qualifying Agent 365 license. Copilot Studio, by contrast, is a tool for building agents, and the Agent Store is where users find and install agents.",
  "why": [
   "Agent 365 is the overarching platform to manage, govern and secure all agents and see their value.",
   "Copilot Studio also shows agents built on other platforms, including their risks.",
   "The Agent Store is the admin tool for governance and security."
  ],
  "reviewReason": null
 },
 "admin-pilotkit-201": {
  "product": "Adoption measures",
  "question": "What's the next sensible step?",
  "clues": [
   "Next week, the first Copilot pilot group starts. So far, all that exists is an Excel list of who gets a license."
  ],
  "answers": [
   "Create a deployment pack with pre-flight checks, phased license assignment, data-protection tests, helpdesk guidance, Champion handoff and go/no-go criteria",
   "Assign a license to all employees at once so nobody is disadvantaged",
   "Just start the pilot and only run data-protection tests if there are complaints",
   "Skip success criteria, because the value of AI can't be measured anyway"
  ],
  "explanation": "The IT admin page on adoption.microsoft.com recommends a step-by-step deployment pack for implementation: pre-flight checks, phased license assignment, data-protection tests, helpdesk guidance, Champion handoff and clear go/no-go criteria – each task with an owner. A license list alone covers only a small part. Licensing everyone at once, by contrast, would undermine a controlled, phased rollout.",
  "why": [
   "Besides licenses, a pilot needs tests, support, Champions and clear decision criteria.",
   "A pilot is fairer if everyone starts at the same time.",
   "Data-protection tests are only worth it once a problem is reported."
  ],
  "reviewReason": null
 },
 "admin-deploytracking-201": {
  "product": "Adoption measures",
  "question": "What's the next sensible step?",
  "clues": [
   "Three months into the rollout, leadership wants to know whether to buy more licenses. A team lead suggests listing employees with low usage by name."
  ],
  "answers": [
   "Immediately revoke all unused licenses and stop the rollout",
   "Evaluate usage, licenses, support and governance over time and derive license and enablement recommendations – without evaluating individuals",
   "Send a named ranking of low users to all team leads",
   "Count prompts per person from the Purview audit log and use them as a performance metric"
  ],
  "explanation": "Adoption.microsoft.com recommends tracking the deployment through usage, licenses, support and governance over time to see what works and where gaps remain – and deriving license and enablement decisions from that without evaluating individuals. A named ranking would do exactly that and cost trust. Counting prompts per person would likewise be a performance assessment rather than a basis for rollout decisions.",
  "why": [
   "Decide on licenses and enablement based on trends and gaps, not by assessing individuals.",
   "Named rankings motivate fastest and are the recommended method.",
   "Unused licenses prove that Copilot has failed."
  ],
  "reviewReason": null
 },
 "admin-community-201": {
  "product": "Copilot Champions",
  "question": "What's the next sensible step?",
  "clues": [
   "After launch, lots of questions come up and good examples get lost in one-to-one chats. Your organization already uses Viva Engage."
  ],
  "answers": [
   "Send a one-off organizational message with a link to the documentation and close the topic",
   "Buy more licenses so more people can ask questions",
   "Build an adoption community with the Copilot community template in Viva Engage and collect and share success stories there",
   "Introduce a separate ticket system just for Copilot questions"
  ],
  "explanation": "The Champions page on adoption.microsoft.com recommends a learning community: it builds excitement, makes learnings shareable and supports future Champions. For enterprises using Viva Engage, the Copilot community template is recommended; smaller organizations can also use Teams. A one-off message or a ticket system may answer individual questions, but it doesn't build lasting exchange.",
  "why": [
   "A community gathers questions and success stories and keeps learning going.",
   "A ticket system replaces a community because every question gets answered individually.",
   "A single message is enough because users work through the documentation on their own."
  ],
  "reviewReason": null
 },
 "admin-sentiment-201": {
  "product": "Copilot Analytics",
  "question": "Make a choice: How do you bring employee sentiment about Copilot into the Copilot Dashboard?",
  "clues": [
   "Besides usage numbers, leadership wants to see how employees experience Copilot's impact – in the same place as the other Copilot insights."
  ],
  "answers": [
   "A Forms survey whose results are distributed by email",
   "Filter the Copilot usage report by prompts per user",
   "Use the number of daily active users as a sentiment indicator",
   "A Viva Pulse survey that feeds into the Microsoft Copilot Dashboard"
  ],
  "explanation": "According to Microsoft Support, Viva Pulse integrates with the Microsoft Copilot Dashboard so leaders can see how Copilot affects their workforce; the dashboard itself provides privacy-protected insights into the impact on key work activities. A separate form does capture opinions, but they don't end up next to the dashboard insights. Usage figures such as active users or prompts say little about how people perceive the value.",
  "why": [
   "Viva Pulse is connected to the Copilot Dashboard and brings sentiment to where leadership already looks.",
   "A Forms survey automatically feeds into the Copilot Dashboard.",
   "Lots of prompts prove that employees are satisfied."
  ],
  "reviewReason": null
 },
 "admin-payg-201": {
  "product": "Copilot Chat",
  "question": "Make a choice: What do you need so employees without a Copilot license can use this agent?",
  "clues": [
   "Copilot Chat is available to everyone. An agent should answer questions about HR policies stored on an internal SharePoint site – also for employees without a Copilot license."
  ],
  "answers": [
   "Set up pay-as-you-go billing so the consumption of these agents is charged",
   "Nothing – all agents are included in Copilot Chat at no extra cost",
   "Publish the agent only in Teams, then there are no costs",
   "Create a DLP policy in the Power Platform admin center"
  ],
  "explanation": "Agents grounded only in instructions and public websites are included in Copilot Chat. Agents using shared tenant data such as SharePoint are billed by consumption for users without a Copilot license and are turned off by default; you set up pay-as-you-go for them in the Microsoft 365 admin center or the Power Platform admin center. A DLP policy, by contrast, governs connectors, not billing.",
  "why": [
   "Agents with tenant data such as SharePoint can only be used by users without a Copilot license through consumption-based billing.",
   "All agents in Copilot Chat are free regardless of their data sources.",
   "The publishing channel determines whether an agent costs money."
  ],
  "reviewReason": null
 },
 "admin-frontier-201": {
  "product": "Microsoft 365 admin center",
  "question": "Which setting fits best?",
  "clues": [
   "An innovation team of 30 people should test new Copilot preview features early. The rest of the organization shouldn't see them yet."
  ],
  "answers": [
   "Create an environment group in the Power Platform admin center",
   "Enable Copilot Frontier for a group in the Copilot settings",
   "Allow Copilot self-service purchases for everyone",
   "Pin Copilot Chat in all Microsoft 365 apps"
  ],
  "explanation": "Under Copilot > Settings in the Microsoft 365 admin center, 'Copilot Frontier' lets you choose which users or groups get access to eligible preview features (in preview) – ideal for a small test group. Self-service purchases, by contrast, only control whether users can buy licenses or trials themselves. An environment group only affects Power Platform environments, not Copilot in Microsoft 365.",
  "why": [
   "Copilot Frontier unlocks preview features specifically for selected users or groups.",
   "Self-service purchases automatically grant access to preview features.",
   "Pinning Copilot Chat turns on new preview features."
  ],
  "reviewReason": null
 },
 "admin-agentkit-201": {
  "product": "Agent Success Kit",
  "question": "Which adoption.microsoft.com offering fits best?",
  "clues": [
   "You want to prepare your tenant for agents and enable employees to create and use agents – including information on admin controls, licensing and payment models, and onboarding email templates."
  ],
  "answers": [
   "Microsoft Scenario Library",
   "Microsoft Champions Community",
   "Agent Success Kit",
   "Copilot Prompt Gallery"
  ],
  "explanation": "The Agent Success Kit on adoption.microsoft.com is made for exactly this: it prepares the tenant for agents and enables users to create and use them – with an IT controls guide, information on licensing and payment methods, training materials and onboarding email templates. A prompt collection or scenario library, by contrast, provides ideas for usage but no information on admin controls or billing.",
  "why": [
   "The Agent Success Kit combines admin controls, licensing and payment information with enablement material.",
   "The Prompt Gallery contains an IT controls guide for agents.",
   "The Champions Community provides payment models for agents."
  ],
  "reviewReason": null
 },
 "admin-scoremyth-201": {
  "product": "AI Adoption Score",
  "question": "Myth or fact?",
  "clues": [
   "“An AI adoption score of 50 means that half of the licensed users use Copilot regularly.”"
  ],
  "answers": [
   "Myth",
   "Fact"
  ],
  "explanation": "The AI adoption score is an average: each licensed user gets a value from their active days in the last 28 days divided by 12, and the tenant score is the mean across all of them. A score of 50 therefore means licensed users are active on 6 out of 28 days on average (about 1.5 days per week). The same score can arise if everyone uses Copilot a little and nobody uses it regularly – it isn't a share of regular users.",
  "why": [
   "The score averages all licensed users' progress toward three active days per week.",
   "The score counts only users who have reached the three-day threshold.",
   "The score shows the share of users with at least one prompt."
  ],
  "reviewReason": null
 },
 "admin-coworkbilling-201": {
  "product": "Copilot Cowork",
  "question": "Myth or fact?",
  "clues": [
   "“A Microsoft Copilot license alone isn't enough for Copilot Cowork: usage is additionally billed on a usage basis through Copilot Credits.”"
  ],
  "answers": [
   "Myth",
   "Fact"
  ],
  "explanation": "According to the Copilot page on adoption.microsoft.com, Cowork is available to work and school accounts with a Microsoft Copilot license and usage-based billing; usage is billed through Copilot Credits, and availability varies by organization and region. A common misconception is that Cowork is simply included in the Copilot license – so anyone introducing it also needs to plan budgets and cost controls. Copilot Chat, by contrast, is already usable with a Microsoft 365 license.",
  "why": [
   "Besides the Copilot license, Cowork requires usage-based billing through Copilot Credits.",
   "Like Copilot Chat, Cowork is included in every Microsoft 365 license at no extra cost.",
   "Copilot Credits only apply to agents in Copilot Studio, not to Cowork."
  ],
  "reviewReason": null
 },
 "admin-championcharter-201": {
  "product": "Copilot Champions",
  "question": "Odd one out: Which task doesn't belong to a Copilot Champion's role?",
  "clues": [
   "You're writing a one-page role charter for your Champions. Three tasks belong in it, one explicitly doesn't."
  ],
  "answers": [
   "Grant security and compliance approvals",
   "Model responsible Copilot use",
   "Share real-world examples and reusable prompts",
   "Gather feedback and connect colleagues with resources"
  ],
  "explanation": "According to adoption.microsoft.com, Champion tasks include modeling responsible use, sharing workflow examples, gathering feedback and connecting peers with resources. Explicitly outside the role are IT support, licensing, security and compliance approvals, formal training and adoption strategy – Champions complement these teams rather than replace them. The charter should therefore also define escalation paths for such topics.",
  "why": [
   "Security and compliance approvals are outside the Champion role.",
   "Sharing prompts isn't a Champion task, it belongs to IT only.",
   "Gathering feedback is the licensing team's job, not the Champions'."
  ],
  "reviewReason": null
 },
 "admin-sharinglimits-201": {
  "product": "Power Platform admin center",
  "question": "Governance alert: What's the problem and how do you fix it?",
  "clues": [
   "In the business units' development environments, makers share unfinished Copilot Studio agents that require sign-in with entire security groups."
  ],
  "answers": [
   "Missing sensitivity labels – encrypt the agents with Purview",
   "Missing licenses – revoke the makers' Copilot Studio licenses",
   "Missing sharing limits – in Managed Environments (or via an environment group) restrict sharing to individuals and limit the number of viewers",
   "Missing data policy – block all connectors in these environments"
  ],
  "explanation": "You configure sharing limits for agents as a Managed Environments control in the Power Platform admin center – per environment or at scale through environment groups and rules. With 'Only share with individuals', sharing with security groups is blocked and you can limit the number of viewers. The rules apply the next time someone shares (with up to an hour's delay), but they don't remove existing access and only apply to agents with authentication. A data policy, by contrast, governs connectors, not who receives the agent.",
  "why": [
   "The risk lies in overly broad sharing – sharing limits in Managed Environments address exactly that.",
   "Blocking all connectors prevents agents from being shared.",
   "Sensitivity labels limit how many people an agent can be shared with."
  ],
  "reviewReason": null
 },
 "admin-ownerless-201": {
  "product": "Agent 365",
  "question": "Governance alert: What's the problem and how do you proceed?",
  "clues": [
   "After a reorganization, many user accounts were deleted. Since then, dozens of shared agents are still available that nobody is responsible for anymore."
  ],
  "answers": [
   "Missing data policy – lock the agents' connectors in the Power Platform admin center",
   "Too little usage – send an organizational message about these agents",
   "License problem – reassign a license to the deleted accounts",
   "Ownerless agents – filter via 'Agents without owners' in the agent registry, review them, and block or delete them"
  ],
  "explanation": "Shared agents become ownerless when their creator's account is deleted. The agent registry in the Microsoft 365 admin center counts agents without owners, filters them with one click and then lets you block or delete them. An organizational message would actually promote usage instead of solving the accountability problem.",
  "why": [
   "Ownerless agents are a governance risk that the agent registry specifically surfaces.",
   "Ownerless agents disappear automatically once the account is deleted.",
   "Relicensing deleted accounts makes them valid owners again."
  ],
  "reviewReason": null
 },
 "admin-selfservice-201": {
  "product": "Microsoft 365 admin center",
  "question": "Where do you start?",
  "clues": [
   "Employees buy Copilot licenses themselves via self-service. From now on, only trials should be possible, no purchases."
  ],
  "answers": [
   "Microsoft 365 admin center – settings and licenses",
   "Copilot usage report / Copilot Analytics",
   "Power Platform admin center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "No admin action – enablement"
  ],
  "explanation": "Under Copilot > Settings > User access in the Microsoft 365 admin center, you control self-service purchases for Microsoft Copilot: allow trials and purchases, allow trials only, or prevent self-service entirely. A suitable admin role such as AI Administrator is enough for this. Purview or the Power Platform admin center have nothing to do with license purchases by users.",
  "why": [
   "Self-service purchases are a Copilot setting in the Microsoft 365 admin center.",
   "License purchases are blocked through data policies in the Power Platform admin center.",
   "This can only be solved with training on the licensing process."
  ],
  "reviewReason": null
 },
 "admin-auditkpi-201": {
  "product": "Copilot usage report",
  "question": "Where do you start?",
  "clues": [
   "The security team suggests calculating the adoption KPIs for leadership from the Purview audit log – such as prompts and active users per month."
  ],
  "answers": [
   "Microsoft 365 admin center – settings and licenses",
   "Copilot usage report / Copilot Analytics",
   "Power Platform admin center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "No admin action – enablement"
  ],
  "explanation": "Microsoft explicitly points out that audit log data is intended for security and compliance, not as a basis for usage reporting; self-built metrics such as prompt or active-user counts may differ from the official figures. For reliable usage numbers, use the Copilot usage report in the Microsoft 365 admin center or the Copilot Dashboard in Viva Insights. Purview remains the right tool for audit and eDiscovery – not for adoption KPIs.",
  "why": [
   "Official usage figures come from the usage report or the Copilot Dashboard, not from audit logs.",
   "The audit log is the most accurate source for adoption KPIs because it contains every interaction.",
   "SharePoint Advanced Management provides the monthly prompt numbers."
  ],
  "reviewReason": null
 },
 "admin-envgroups-201": {
  "product": "Power Platform admin center",
  "question": "Where do you start?",
  "clues": [
   "The same sharing limits and AI settings should apply to 40 department environments – set centrally and impossible for local environment admins to override."
  ],
  "answers": [
   "Microsoft 365 admin center – settings and licenses",
   "Copilot usage report / Copilot Analytics",
   "Power Platform admin center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "No admin action – enablement"
  ],
  "explanation": "Environment groups in the Power Platform admin center bundle managed environments like folders; published group rules, for example on sharing or AI features, apply to all members and are read-only locally. Per-environment exceptions aren't currently possible, and only managed environments can be members. The Microsoft 365 admin center, by contrast, controls Copilot and agent settings in Microsoft 365, not Power Platform environments.",
  "why": [
   "Environment groups with published rules set settings centrally and lock them locally.",
   "The Copilot settings in the Microsoft 365 admin center automatically apply to all Power Platform environments.",
   "Purview policies define sharing limits for environments."
  ],
  "reviewReason": null
 },
 "admin-agentaudit-201": {
  "product": "Microsoft Purview",
  "question": "Where do you start?",
  "clues": [
   "Internal audit requires that the activities of agents in the tenant are recorded traceably so you're ready for audits."
  ],
  "answers": [
   "Microsoft 365 admin center – settings and licenses",
   "Copilot usage report / Copilot Analytics",
   "Power Platform admin center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "No admin action – enablement"
  ],
  "explanation": "In Microsoft Agent 365, Microsoft Purview takes care of the part of governance that records agent activity so the organization is audit-ready; Purview also helps prevent oversharing and data leakage by agents. The agent registry in the Microsoft 365 admin center shows ownership, usage and risks, but it isn't an audit log. Usage reports count activity but don't provide audit-proof evidence.",
  "why": [
   "Purview records agent activity for audits.",
   "The usage report is an audit-proof log of all agent actions.",
   "The Power Platform admin center logs all Microsoft 365 agents for audit."
  ],
  "reviewReason": null
 },
 "admin-satisfaction-201": {
  "product": "Copilot Analytics",
  "question": "Where do you start?",
  "clues": [
   "In the Copilot Dashboard, the finance department shows high usage but a low satisfaction rate (thumbs up/down). Licenses and settings are correct."
  ],
  "answers": [
   "Microsoft 365 admin center – settings and licenses",
   "Copilot usage report / Copilot Analytics",
   "Power Platform admin center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "No admin action – enablement"
  ],
  "explanation": "According to the Copilot Dashboard documentation, high usage combined with low satisfaction suggests employees are actively using Copilot but struggling – a case for targeted enablement for this group. The satisfaction rate only appears once there are 30 feedback responses from at least five people within 28 days. A new setting in the admin center wouldn't solve anything, because everything is technically correct.",
  "why": [
   "High usage with low satisfaction signals difficulties in using it – so enablement rather than configuration.",
   "Low satisfaction means a Copilot setting is configured incorrectly.",
   "Purview must check whether the responses contain confidential data."
  ],
  "reviewReason": null
 },
 "admin-chatenable-201": {
  "product": "Copilot Chat",
  "question": "Where do you start?",
  "clues": [
   "Copilot Chat has been available to everyone for weeks and is pinned in the apps, but it's hardly used. Many people don't know what to use it for."
  ],
  "answers": [
   "Microsoft 365 admin center – settings and licenses",
   "Copilot usage report / Copilot Analytics",
   "Power Platform admin center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "No admin action – enablement"
  ],
  "explanation": "When the technology works, what's usually missing is enablement. The Copilot Chat Success Kit on adoption.microsoft.com provides onboarding email templates, a trainer kit, a '4 steps to adoption' handout and scenarios by function such as finance, HR or sales. More settings in the admin center, by contrast, wouldn't close the knowledge gap.",
  "why": [
   "The hurdle is a lack of knowledge about use cases – onboarding, training and scenarios help with that.",
   "Copilot Chat must additionally be enabled in Purview.",
   "Copilot Chat can't be used at all without a Copilot license."
  ],
  "reviewReason": null
 }
};
