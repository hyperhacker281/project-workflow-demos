(() => {
  const laptop = ["▤", "Project dashboard", "Slide 01 · Pair with a private device", "mirror"];
  const second = ["▥", "Sprint board", "Slide 02 · Shared screen updated", "mirror"];
  const closed = ["▯", "Waiting for a session", "Compare the pairing code to connect"];
  const ready = ["✓", "Paired device", "Waiting for screen sharing"];
  const devices = [["Windows laptop","laptop"],["Android phone","phone"],["iPad","tablet"]];
  window.demoScenario = {
    app:"DevCon", title:"Your devices, one workspace.",
    subtitle:"Pair a sample laptop, phone, and iPad. Start a screen-sharing session or transfer a file to see how DevCon keeps the devices in sync.",
    devices,
    features:[
      {
        label:"Screen sharing", title:"Mirror the Windows screen", path:"Windows laptop → Android phone and iPad",
        help:"Start sharing the sample laptop. Both receivers then show the exact same screen. Change slides to see all three views update.",
        action:"Share screen", steps:["Confirm the device pairing","Start the screen stream","Mirror onto phone and iPad"],
        initial:{devices:[laptop,closed,closed],status:"The receivers are waiting to be paired."},
        frames:[
          {devices:[laptop,["⋮","Pairing code 482 613","Matches the laptop"],["⋮","Pairing code 482 613","Matches the laptop"]],highlight:[1,2],status:"Both receivers confirm the same simulated pairing code."},
          {devices:[laptop,ready,ready],highlight:[0],send:true,status:"Starting a screen session with the paired devices."},
          {devices:[laptop,laptop,laptop],highlight:[0,1,2],status:"Phone and iPad are mirroring the laptop. Select Next slide to see a synchronized change."}
        ],
        alternate:{label:"Next slide",back:"Previous slide",frame:{devices:[second,second,second],highlight:[0,1,2],status:"The sample dashboard changed on all three devices."}}
      },
      {
        label:"File transfer", title:"Send a file to the laptop", path:"Android phone → Windows laptop",
        help:"Choose the sample file on the phone and watch it appear in the laptop’s received files.",
        action:"Send sample file", steps:["Select field-notes.txt","Transfer to the paired laptop","Open the received file"],
        initial:{devices:[["▤","Received files","No transfers yet"],["▧","field-notes.txt","Ready to send"],ready],status:"The sample file is selected on Android."},
        frames:[
          {devices:[["▤","Received files","No transfers yet"],["▧","field-notes.txt","Target: Windows laptop"],ready],highlight:[1],status:"The phone chooses Windows as the destination."},
          {devices:[["⇣","Receiving file","field-notes.txt"],["⇢","Sending","Transferring to laptop"],ready],highlight:[0,1],send:true,status:"The file moves inside the paired session."},
          {devices:[["✓","field-notes.txt","Received files · 12 KB"],["✓","Transfer complete","Sent to Windows"],ready],highlight:[0],status:"The file is available in the laptop’s received files."}
        ],
        alternate:{label:"Open received file",back:"Back to files",frame:{devices:[["▤","Field notes","Bring the demo adapter. Check the projector."],["✓","Transfer complete","Sent to Windows"],ready],highlight:[0],status:"Opened the fictional file on the laptop."}}
      },
      {
        label:"Notifications", title:"Review connected-device updates", path:"Android phone → connected dashboard",
        help:"Watch a sample phone notification appear in the laptop dashboard without opening the phone.",
        action:"Trigger sample notification", steps:["Phone receives a notification","Relay to paired dashboard","Read from Windows"],
        initial:{devices:[["◉","Notifications","No recent updates"],["▯","Android home","Waiting"],ready],status:"The connected dashboard is idle."},
        frames:[
          {devices:[["◉","Notifications","No recent updates"],["✉","Project chat","The review starts in 10 minutes."],ready],highlight:[1],status:"An invented chat notification arrives on Android."},
          {devices:[["↻","Refreshing dashboard","Receiving from Android"],["✉","Project chat","The review starts in 10 minutes."],ready],highlight:[0,1],send:true,status:"The paired session relays the update."},
          {devices:[["✉","Project chat · Android","The review starts in 10 minutes."],["✉","Project chat","The review starts in 10 minutes."],ready],highlight:[0],status:"You can now read the update in the Windows dashboard."}
        ]
      }
    ]
  };
})();
