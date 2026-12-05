(() => {
  const clip = "Meeting moved to 10:30.";
  const waiting = ["▤","Clip inbox","Waiting for a new clip"];
  const vault = ["▣","Vault locked","Unlock to open saved entries"];
  const devices = [["Windows laptop","laptop"],["Android phone","phone"],["iPad","tablet"]];
  window.demoScenario = {
    app:"Clipvault", title:"Copy here. Pick up there.",
    subtitle:"Send clipboard items to your other devices, move a file from a phone, or see what happens when you save a password in the encrypted vault.",
    devices,
    features:[
      {
        label:"Clipboard sync", title:"Send a clip to two devices", path:"Windows clipboard → Android phone and iPad",
        help:"Send sample text from Windows. The two clip inboxes receive matching copies.",
        action:"Send clipboard", steps:["Copy the sample text","Relay to connected devices","Open the received clip"],
        initial:{devices:[["▤","Clipboard composer",clip],waiting,waiting],status:"Sample text is ready on Windows."},
        frames:[
          {devices:[["✓","Copied on Windows",clip],waiting,waiting],highlight:[0],status:"The Windows clipboard has the sample text."},
          {devices:[["⇢","Sending clip",clip],["↻","Inbox updating","Receiving from Windows"],["↻","Inbox updating","Receiving from Windows"]],highlight:[0],send:true,status:"Clipvault delivers the same item to both paired views."},
          {devices:[["✓","Sent to two devices",clip],["▤","Clip received",clip],["▤","Clip received",clip]],highlight:[1,2],status:"Android and iPad show the new clipboard item in their history."}
        ],
        alternate:{label:"Copy on iPad",back:"Back to inbox",frame:{devices:[["✓","Sent to two devices",clip],["▤","Clip received",clip],["✓","Copied on iPad",clip]],highlight:[2],status:"The iPad clipboard now shows its simulated copy."}}
      },
      {
        label:"Password vault", title:"Save a fictional login", path:"Windows vault editor → encrypted vault",
        help:"The animation shows the login being sealed on Windows. The phone and iPad receive an encrypted entry and display it only after unlocking.",
        action:"Save sample password", steps:["Enter a sample login","Seal the record locally","Update each encrypted vault"],
        initial:{devices:[["◇","Demo account","Password · ••••••••"],vault,vault],status:"The sample login is ready to save."},
        frames:[
          {devices:[["◇","Saving Demo account","Preparing a vault record"],vault,vault],highlight:[0],status:"Clipvault gathers the sample entry on the Windows device."},
          {devices:[["⬡","Record encrypted","Ciphertext ready to sync"],vault,vault],highlight:[0],send:true,status:"Only the sealed record is represented in transit."},
          {devices:[["✓","Demo account saved","Encrypted vault · 1 entry"],["▣","1 encrypted entry","Unlock to open"],["▣","1 encrypted entry","Unlock to open"]],highlight:[1,2],status:"Both devices have the sealed entry. Nothing is visible while locked."}
        ],
        alternate:{label:"Simulate unlock on iPad",back:"Lock iPad vault",frame:{devices:[["✓","Demo account saved","Encrypted vault · 1 entry"],["▣","1 encrypted entry","Vault remains locked"],["◇","Demo account","Password · ••••••••"]],highlight:[2],status:"The iPad shows the sample login after a simulated unlock."}}
      },
      {
        label:"File sharing", title:"Send a phone file", path:"Android share menu → Windows laptop and iPad",
        help:"Queue a fictional PDF in the phone share menu and see the resulting download cards.",
        action:"Share sample PDF", steps:["Choose a sample PDF","Send the file to Clipvault","Show download cards"],
        initial:{devices:[waiting,["▧","Field notes.pdf","Android share menu"],waiting],status:"A fictional PDF is selected."},
        frames:[
          {devices:[waiting,["✓","Share to Clipvault","Field notes.pdf"],waiting],highlight:[1],status:"Android shares the sample PDF with Clipvault."},
          {devices:[["↻","Receiving file","Field notes.pdf"],["⇢","Uploading","Field notes.pdf"],["↻","Receiving file","Field notes.pdf"]],highlight:[1],send:true,status:"The sample file is queued for both devices."},
          {devices:[["⇣","Field notes.pdf","Ready to download"],["✓","File shared","Field notes.pdf"],["⇣","Field notes.pdf","Ready to download"]],highlight:[0,2],status:"The file appears in Windows and iPad clip history."}
        ]
      }
    ]
  };
})();
