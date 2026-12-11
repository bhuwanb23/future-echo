/**
 * Stage 1.4 — the interface copy system.
 *
 * Every narrative-facing string the user reads lives here. Scene components
 * render `COPY.*`; they do not author their own lines.
 */

export const COPY = {
  opening: {
    lines: [
      "Every future begins as a possibility.",
      "Most possibilities disappear without anyone noticing.",
      "People only arrive here at crossroads.",
      "Something brought you here.",
    ],
    cta: "Continue",
  },

  observatory: {
    eyebrow: "The Observatory of Futures",
    headline: "Meet the person you're becoming.",
    body: "Every future begins as a possibility.",
    cta: "Enter The Observatory",
  },

  reflection: {
    dream: {
      question: "What future calls to you?",
      placeholders: [
        "Build something meaningful",
        "Create work people remember",
        "Explore beyond certainty",
        "Help people heal",
        "Leave something behind worth finding",
      ],
      ariaLabel: "Dream for your future",
    },
    fear: {
      question: "What are you most afraid of becoming?",
      placeholders: [
        "Someone who never tried",
        "Someone who settled",
        "Someone who gave up",
        "Someone who stopped growing",
      ],
      ariaLabel: "Fear of becoming",
    },
    path: {
      question: "Which road are you walking today?",
      message: "Choose the road you are walking today.",
    },
    habit: {
      question: "What do you practice most often?",
      message: "Choose what you practice most often.",
    },
    age: {
      question: "Which chapter are you in?",
      message: "Choose the chapter you are in.",
    },
    constellationForming: {
      headline: "Your constellation is forming.",
      body: "The Observatory has enough to begin.",
    },
  },

  constellation: {
    headline: "Your constellation",
    body: "The shape of what you carry, and what you are becoming.",
    cta: "Continue Forward",
    back: "Return to Reflection",
    missingHeadline: "Your constellation needs a profile.",
  },

  fracture: {
    prompt: "Three futures. One becomes yours.",
    cta: "Continue Forward",
    captions: {
      stable: "There is something every future has in common.",
      vibrating: "None of them remain unchanged.",
      collapsing: "Identity becoming compressed.",
      singularity: "",
      fracturing: "Multiple possibilities are born.",
      revealed: "Choose the future that feels like yours.",
      selected: "The path is chosen.",
    },
  },

  waiting: {
    captions: {
      arrival: "Every choice leaves a room behind.",
      unchosen: "Not every possibility becomes a life.",
      silence: "Nothing here is angry. Nothing here is waiting for an apology.",
    },
    thresholdEyebrow: "One future survived.",
    thresholdHeadline: "The Echo",
    cta: "Enter the Echo",
    roomLabel: "The Waiting Room",
    soundOn: "Sound on",
    soundOff: "Sound off",
    soundOnAria: "Turn Waiting Room sound on",
    soundOffAria: "Mute Waiting Room sound",
  },

  echo: {
    eyebrow: "The Echo",
    letterReady: "The conversation has become a letter. It is waiting for you.",
    letterCta: "Open The Letter",
    continue: "Continue",
  },

  letter: {
    preparing: "Preparing your letter...",
    keep: "Keep This Letter",
    kept: "Letter Kept",
    export: "Export / Print",
    promise: "Leave A Promise",
    qualityPrefix: "Quality check:",
  },

  promise: {
    question: "What promise will you make to the future you chose?",
    helper: "Keep it small. Keep it real. Keep it alive.",
    placeholder: "I will...",
    suggest: "Suggest a Promise",
    submit: "Make This Promise",
    star: "Your promise has become a star.",
    capsuleQuestion: "When should your Echo return?",
    seal: "Seal Time Capsule",
    launch: "Your promise is on its way.",
    suggestionPrefix: "Suggestion:",
    habitActions: {
      building: "build one small thing",
      learning: "learn one new idea",
      reflecting: "write one honest reflection",
      connecting: "reach out to one person",
      avoiding: "take one step you have been avoiding",
    },
    fallbackAction: "take one small step",
  },

    finale: {
    lines: [
      "Every future begins as a possibility.",
      "Every possibility begins as a choice.",
      "The rest is up to you.",
    ],
    message: "See you soon.\n\n— Your Echo",
    promiseInConstellation: "Your promise is now part of your constellation.",
    readEnding: "Read the ending",
    beginAgain: "Begin again",
  },

  return: {
    eyebrow: "Welcome back",
    sealedPromise: "Your sealed promise",
    capsuleSealed: "Your capsule is sealed.",
    capsuleReady: "Your capsule is ready to open.",
    daysUntil: "days until your capsule opens.",
    dayUntil: "day until your capsule opens.",
    readEnding: "Read the ending",
    beginAgain: "Begin again",
    missingHeadline: "There is no sealed capsule to return to yet.",
        beginJourney: "Begin",
  },

  errors: {
    title: "Something went wrong.",
    body: "The signal faded. Reload to continue.",
    reload: "Reload",
  },

  futures: {
    familiar: {
      title: "Familiar",
      description: "Nothing terrible happened.\nNothing extraordinary happened either.",
      motionLabel: "Slow / Stable / Ordered",
    },
    brave: {
      title: "Brave",
      description: "I never became fearless.\nI simply stopped letting fear vote.",
      motionLabel: "Energetic / Expanding",
    },
    waiting: {
      title: "Waiting",
      description: "Tomorrow became a habit.",
      motionLabel: "Minimal / Slow / Fading",
    },
  },
} as const;
