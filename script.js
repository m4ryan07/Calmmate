document.addEventListener('DOMContentLoaded', function () {
    const chatMessages = document.getElementById('chat-messages');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');

    // ─── Response Bank ───────────────────────────────────────────────────────────

    const responseMap = [
        // Greetings
        {
            keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'good afternoon', 'howdy'],
            responses: [
                "Hello! 🌿 It's lovely to have you here. How are you feeling in this moment?",
                "Hey there! 😊 I'm really glad you reached out. What's on your heart today?",
                "Hi! Welcome to your little corner of calm. How's your day been treating you?",
            ]
        },
        // Goodbye
        {
            keywords: ['bye', 'goodbye', 'see you', 'take care', 'gotta go', 'later', 'ciao'],
            responses: [
                "Take care of yourself 🌱 Remember, you can always come back whenever you need a moment of calm.",
                "Goodbye for now! Carry a little peace with you wherever you go. 🍃",
                "See you soon! Remember — even one deep breath can change everything. Take good care. 💚",
            ]
        },
        // Thanks
        {
            keywords: ['thank', 'thanks', 'helpful', 'appreciate', 'grateful'],
            responses: [
                "You're so welcome! 💚 Just being here for you is what I'm here for.",
                "Of course! 🌿 You deserve support. Is there anything else you'd like to explore?",
                "Glad I could help! Remember, you're doing better than you think. 🌸",
            ]
        },
        // Anxiety
        {
            keywords: ['anxious', 'anxiety', 'nervous', 'panic', 'panicking', 'heart racing', 'worry', 'worried', 'fear', 'scared', 'afraid'],
            responses: [
                "I hear you — anxiety can feel really overwhelming. Let's slow it down together. Try this: breathe in for 4 counts, hold for 4, out for 6. Repeat a few times. How does that feel? 🌬️",
                "That tight, restless feeling is so uncomfortable. You're safe right now. Can you name 5 things you can see around you? It helps anchor you to the present. 🌿",
                "Anxiety often tricks us into thinking the worst. What's the one thing you're most worried about right now? Sometimes saying it out loud makes it smaller. 💙",
                "Try placing one hand on your heart and one on your belly. Feel the rise and fall. You're here. You're okay. One breath at a time. 🌸",
            ]
        },
        // Sadness / Depression
        {
            keywords: ['sad', 'sadness', 'depressed', 'depression', 'cry', 'crying', 'tears', 'hopeless', 'empty', 'numb', 'lonely', 'alone', 'unhappy', 'miserable'],
            responses: [
                "I'm really sorry you're carrying that weight. Sadness deserves to be felt, not rushed away. You don't have to be okay right now. 💙 Would you like to talk about what's making you feel this way?",
                "It's okay to not be okay. You're not broken — you're human. What's one small thing that usually brings you even a tiny bit of comfort?",
                "When everything feels grey, sometimes the kindest thing is to just rest. Have you been able to take any gentle care of yourself today — even just water or a few minutes outside?",
                "Loneliness can be one of the hardest feelings. You're not alone right now, though. I'm here. Tell me what's going on. 🌿",
            ]
        },
        // Anger / Frustration
        {
            keywords: ['angry', 'anger', 'mad', 'furious', 'frustrated', 'frustration', 'annoyed', 'irritated', 'rage', 'livid', 'pissed'],
            responses: [
                "That frustration is valid. Before we think it through, try this: clench your fists tightly for 5 seconds, then slowly release. Feel any difference? 🌬️",
                "Anger often means something important to us has been crossed. What happened that sparked this feeling?",
                "Sometimes anger is just sadness in a loud coat. What's underneath it for you right now?",
                "It's okay to feel this. Can you take a short walk or step outside for a moment? Movement really does help process these big emotions. 🍃",
            ]
        },
        // Stress
        {
            keywords: ['stress', 'stressed', 'overwhelmed', 'too much', 'can\'t cope', 'pressure', 'swamped', 'buried', 'drowning', 'overloaded'],
            responses: [
                "When everything piles up, it can feel impossible. Let's make it smaller — what's the one thing weighing on you the most right now?",
                "You don't have to tackle everything at once. What if you just focused on the next 10 minutes? What does 'okay' look like in the next 10 minutes? 🌱",
                "Stress means you care — but caring shouldn't cost you your peace. Have you been able to take any breaks today?",
                "Try this quick reset: roll your shoulders back, unclench your jaw, and take one slow breath. 🌬️ That's a real reset button. How are you feeling now?",
            ]
        },
        // Tiredness / Sleep
        {
            keywords: ['tired', 'exhausted', 'fatigue', 'fatigued', 'sleepy', 'sleep', 'no energy', 'burnt out', 'burnout', 'drained', 'restless', 'insomnia', "can't sleep"],
            responses: [
                "Your body is asking for rest — and that's a valid need. Is it physical tiredness, emotional exhaustion, or both? 🌿",
                "Sometimes our minds are too busy to let our bodies rest. Try writing down everything on your mind before bed — it helps empty the mental backlog. 📝",
                "Rest isn't laziness. It's necessary. Even 10 minutes of quiet stillness counts. Have you had a proper pause today?",
                "When sleep feels far away, try the 4-7-8 technique: breathe in for 4, hold for 7, out for 8. It activates your nervous system's calm mode. 🌙",
            ]
        },
        // Loneliness
        {
            keywords: ['lonely', 'alone', 'isolated', 'no one cares', 'no friends', 'disconnected', 'invisible'],
            responses: [
                "Feeling unseen is one of the hardest things. I want you to know — you matter, and your feelings matter. I'm here. Tell me more. 💙",
                "Loneliness can make everything feel louder and heavier. Is there anyone in your life you feel safe reaching out to, even with a small message?",
                "You reached out here, which took courage. That means something. You're not as alone as it feels right now. 🌿",
            ]
        },
        // Gratitude / Positive
        {
            keywords: ['happy', 'great', 'amazing', 'good', 'wonderful', 'excited', 'joyful', 'blessed', 'grateful', 'content', 'fantastic', 'excellent'],
            responses: [
                "That's beautiful to hear! 🌸 What's been the highlight of your day so far?",
                "I love that energy! ✨ Good moments deserve to be noticed. What's making you feel this way?",
                "Hold on to that feeling! 💚 What small thing contributed most to your happiness today?",
                "That's wonderful! 🌟 Happiness is worth celebrating. Is there something you'd like to share or talk about?",
            ]
        },
        // Meditation / Breathing
        {
            keywords: ['meditation', 'meditate', 'breathing', 'breathe', 'mindfulness', 'mindful', 'relax', 'calm down', 'exercise'],
            responses: [
                "Let's try a simple breathing exercise together. 🌬️ Breathe in slowly for 4 counts... hold for 4... and release for 6. Repeat 3 times. Notice how your body feels after.",
                "A 5-minute body scan is wonderful for grounding. Close your eyes and slowly notice each part of your body from your feet upward — just observe, without judgment. 🌿",
                "Box breathing is one of the most powerful tools: in for 4, hold for 4, out for 4, hold for 4. It's used by everyone from athletes to surgeons. Want to try? 🌸",
                "Mindfulness is just noticing what is. Right now, can you name 3 things you can feel physically — like your feet on the floor or air on your skin? 🍃",
            ]
        },
        // Motivation / Purpose
        {
            keywords: ['motivation', 'motivated', 'inspire', 'inspire me', 'purpose', 'meaning', 'stuck', 'lost', 'direction', 'goal', 'unmotivated', 'motivate me'],
            responses: [
                "Sometimes we lose momentum because we've drifted from what truly matters. What did you care about most when you felt most alive? 🌱",
                "You don't need a big leap — just a small step. What's one tiny thing you could do in the next 5 minutes that moves you forward? ✨",
                "Feeling stuck is usually a sign you're on the edge of something. What's one fear that might be holding you back right now? 💙",
                "Here's a gentle reminder: progress isn't always visible. You may be growing in ways you can't see yet. Keep going. 🌿",
            ]
        },
        // Grief / Loss
        {
            keywords: ['grief', 'grieve', 'loss', 'lost', 'miss', 'missing', 'death', 'died', 'gone', 'heartbroken', 'heartbreak'],
            responses: [
                "Grief is love with nowhere to go. It's one of the most human experiences there is. I'm so sorry for your loss. 💙 Would you like to share about them?",
                "There's no timeline for grief. Be gentle with yourself. What do you need most right now — to talk, to sit quietly, or something else?",
                "Loss changes us. It's okay to feel that deeply. You're not alone in carrying this. I'm here with you. 🌿",
            ]
        },
        // Self-worth / Confidence
        {
            keywords: ['worthless', 'useless', 'failure', 'hate myself', 'self hate', 'not good enough', 'confidence', 'insecure', 'ugly', 'stupid', 'loser'],
            responses: [
                "Those thoughts are lying to you. You are not your worst moments. What's one thing — even something small — you've done well recently? 🌱",
                "It sounds like you're being very hard on yourself right now. Would you speak to a friend this way? You deserve the same kindness you'd give others. 💙",
                "The fact that you care about being better already says something meaningful about you. You are more than enough, even when it doesn't feel that way. 🌿",
            ]
        },
        // Work / Study pressure
        {
            keywords: ['work', 'job', 'career', 'boss', 'deadline', 'exam', 'study', 'school', 'college', 'university', 'assignment', 'fail', 'failing'],
            responses: [
                "Academic and work pressure can be intense. Remember: you are not your grades or your output. What's the most urgent thing on your plate right now?",
                "Deadlines have a way of making everything feel like an emergency. Try writing a short list of what truly needs to happen today vs what can wait. 📝",
                "Is this pressure coming from external expectations or your own? Sometimes distinguishing that helps us figure out what we actually need. 🌿",
            ]
        },
    ];

    const fallbackResponses = [
        "I hear you. Would you like to share a little more about what's going on? I'm here. 🌿",
        "That sounds significant. How long have you been feeling this way?",
        "Thank you for sharing that. Sometimes just putting words to our feelings helps. What do you need most right now?",
        "I'm listening. Take your time. 💙",
        "What you're going through matters. Would it help to try a quick breathing exercise or talk it through?",
        "You're not alone in this. What's been on your mind lately?",
        "Every feeling you have is valid. What would help you feel even 10% better right now?",
    ];

    // ─── Helpers ─────────────────────────────────────────────────────────────────

    function getBotResponse(userMessage) {
        const msg = userMessage.toLowerCase();

        for (const entry of responseMap) {
            if (entry.keywords.some(k => msg.includes(k))) {
                return entry.responses[Math.floor(Math.random() * entry.responses.length)];
            }
        }

        return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
    }

    function addMessage(text, isUser = false) {
        const message = document.createElement('div');
        message.classList.add('message', isUser ? 'user' : 'bot');

        const avatar = document.createElement('div');
        avatar.classList.add('msg-avatar');
        avatar.textContent = isUser ? '🧑' : '🌿';

        const content = document.createElement('div');
        content.classList.add('message-content');
        content.textContent = text;

        message.appendChild(avatar);
        message.appendChild(content);
        chatMessages.appendChild(message);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function showTyping() {
        const typingDiv = document.createElement('div');
        typingDiv.classList.add('message', 'bot');
        typingDiv.id = 'typing-indicator';

        const avatar = document.createElement('div');
        avatar.classList.add('msg-avatar');
        avatar.textContent = '🌿';

        const indicator = document.createElement('div');
        indicator.classList.add('typing-indicator');
        indicator.innerHTML = '<span></span><span></span><span></span>';

        typingDiv.appendChild(avatar);
        typingDiv.appendChild(indicator);
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function removeTyping() {
        const el = document.getElementById('typing-indicator');
        if (el) el.remove();
    }

    function handleUserMessage(message) {
        const text = (message || userInput.value).trim();
        if (!text) return;

        addMessage(text, true);
        userInput.value = '';

        showTyping();

        const delay = 800 + Math.random() * 600;
        setTimeout(() => {
            removeTyping();
            addMessage(getBotResponse(text));
        }, delay);
    }

    // ─── Events ──────────────────────────────────────────────────────────────────

    sendBtn.addEventListener('click', () => handleUserMessage());

    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleUserMessage();
    });

    userInput.focus();

    // Global function for mood pills
    window.sendMood = function (mood) {
        handleUserMessage(mood);
        userInput.focus();
    };
});
