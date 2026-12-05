(() => {
  const idle=["◉","Ready for a request","Waiting in the sample session"];
  const phone=["▯","Android companion","No new actions"];
  const tablet=["▤","iPad dashboard","No new cards"];
  window.demoScenario = {
    app:"Jarvis", title:"Ask once. See what happens.",
    subtitle:"Watch Jarvis turn a sample command into a reminder, translated meeting captions, or a resume draft. These scenes use fictional requests and responses.",
    devices:[["Windows laptop","laptop"],["Android phone","phone"],["iPad","tablet"]],
    features:[
      {
        label:"Voice and reminders", title:"Turn a spoken request into a reminder", path:"Voice request → Windows, Android and iPad",
        help:"Run a sample voice command, then watch the reminder appear on the connected views. No microphone is used.",
        action:"Play sample command", steps:["Show the sample transcript","Recognize the reminder skill","Display the scheduled reminder"],
        initial:{devices:[idle,phone,tablet],status:"Jarvis is ready to receive a sample transcript."},
        frames:[
          {devices:[["◉","Heard a request","Remind me to check the notes in 15 minutes.","voice"],phone,tablet],highlight:[0],status:"The sample transcript appears on the Windows assistant."},
          {devices:[["↻","Reminder skill","Check the notes · in 15 minutes","voice"],phone,tablet],highlight:[0],send:true,status:"Jarvis identifies the action and the delay."},
          {devices:[["✓","Reminder scheduled","Check the notes · in 15 minutes"],["◷","Reminder","Check the notes · 15 min"],["▤","Upcoming reminders","Check the notes · 15 min"]],highlight:[0,1,2],status:"The reminder is visible on the three simulated devices."}
        ],
        alternate:{label:"Show reminder alert",back:"Show scheduled reminder",frame:{devices:[["◷","Reminder due","Check the notes"],["✦","Jarvis notification","Check the notes"],["✓","Reminder delivered","Check the notes"]],highlight:[1],status:"The example arrives as an Android notification."}}
      },
      {
        label:"Meeting translation", title:"Follow a translated caption", path:"Sample meeting → device captions",
        help:"Run a fictional German caption through the demonstration and see the matching English translation.",
        action:"Translate sample caption", steps:["Show the sample caption","Display the translated line","Show the subtitle in the meeting"],
        initial:{devices:[["◉","Meeting assistant","Waiting for a sample caption"],phone,tablet],status:"The demo uses a prerecorded text example."},
        frames:[
          {devices:[["◉","German caption","Das Treffen beginnt um zehn Uhr.","voice"],phone,tablet],highlight:[0],status:"The original German line is shown."},
          {devices:[["↻","Translating","Preparing the English caption"],phone,tablet],highlight:[0],send:true,status:"The interface displays the translation step."},
          {devices:[["✓","English caption","The meeting starts at ten o’clock."],["▤","Live caption","The meeting starts at ten."],["▤","Meeting notes","Start time: 10:00"]],highlight:[0,1,2],status:"The translated sample line appears in the meeting view."}
        ]
      },
      {
        label:"Resume workflow", title:"Queue a sample resume", path:"Jarvis request → resume draft site",
        help:"See the request acknowledged while the sample draft is prepared. Open the fictional draft when it's marked ready.",
        action:"Request sample resume", steps:["Receive the resume request","Show the background job","Notify that the draft is ready"],
        initial:{devices:[idle,phone,tablet],status:"The sample request is ready."},
        frames:[
          {devices:[["◉","Heard a request","Create a sample project coordinator resume.","voice"],phone,tablet],highlight:[0],status:"Jarvis acknowledges the sample request."},
          {devices:[["✓","Request queued","You can keep using Jarvis."],phone,["↻","Resume drafts","Preparing a fictional draft"]],highlight:[2],send:true,status:"The separate resume workspace shows progress."},
          {devices:[["✓","Draft ready","Open the resume workspace"],["✦","Jarvis notification","A new draft is ready"],["▤","Resume drafts","Alex Example · draft ready"]],highlight:[1,2],status:"Jarvis posts a ready notification. No download is required."}
        ],
        alternate:{label:"Open sample draft",back:"Back to draft list",frame:{devices:[["✓","Draft ready","Draft opened on iPad"],["✦","Jarvis notification","A new draft is ready"],["▤","Alex Example","Project coordinator · sample experience and skills"]],highlight:[2],status:"The iPad shows a fictional resume draft."}}
      }
    ]
  };
})();
