(() => {
  const step = (from,to,label,note,message,gate) => ({from,to,label,note,message,gate});
  const verify = site => step("hub","registry","Verify the provider’s origin","The registry checks that this provider is active before the assistant contacts it.",{operation:"providers.verify",provider:site});
  const request = (from,to,question) => step(from,to,"Ask the receiving agent","A public question can cross the verified connection. The patient’s identity and CareID stay with the hub.",{message:{type:"human",text:question}});
  window.careFlows = {
    "Find & book": {prompt:"Find an appointment at Willow Street tomorrow morning.",steps:[
      step("hub","registry","Sign in with sample CareID","The registry confirms a fictional patient session. The session stays in the hub page.",{operation:"careid.login",session:"kept in patient hub"}),
      verify("clinic"),
      request("hub","clinic","What appointments are available tomorrow morning?"),
      step("clinic","hub","Return available slots","The clinic agent sends a public availability answer.",{slots:["10:30","11:45"],timezone:"local"}),
      step("hub","clinic","Confirm a booking","The hub waits for the patient to choose and approve before calling the booking API.",{operation:"appointments.create",slot:"10:30"},"Confirm sample booking"),
      step("clinic","registry","Request access to selected records","A scoped sharing request is separate from the booking.",{event:"grant.request",purpose:"sample visit"}),
      step("registry","clinic","Share approved items only","The patient reviews the scope. The clinic gets the selected record through the grant.",{event:"grant.fetch",include:["sample visit summary"]},"Approve sample sharing"),
      step("clinic","hub","Show the visit in the hub","The appointment and sharing receipt are visible in the patient’s visit.",{visit:"booked",sharing:"sample visit summary"})
    ]},
    "Referral & report": {prompt:"Follow the clinic’s sample lab referral.",steps:[
      step("clinic","registry","Check lab and hospital listings","The clinic checks registered partner origins before the handoff.",{operation:"providers.verify",providers:["lab","hospital"]}),
      step("clinic","hospital","Ask about specialist availability","The partner receives a non-personal availability question.",{message:{type:"human",text:"Are there follow-up appointments available next week?"}}),
      step("clinic","lab","Send the lab order","The signed server message carries only the authorized details for the sample order.",{event:"orders.inbox",order:"ORDER-DEMO",scope:"sample lab order"}),
      step("hub","lab","Confirm a collection slot","The patient chooses the offered collection.",{operation:"appointments.create",slot:"09:15"},"Confirm sample collection"),
      step("lab","registry","Release a report copy","The lab sends a signed sample copy. The issuer keeps its own original.",{event:"record.push",kind:"lab report",status:"available"}),
      step("registry","hub","Show a new report","The patient can see the report in My records.",{notification:"Sample report available"})
    ]},
    "Find a pharmacy": {prompt:"Which pharmacy can fill the sample prescription?",steps:[
      step("hub","registry","Check pharmacy origins","The coordinator checks all three registry listings before it asks them.",{operation:"providers.verify",providers:["pharmacy-linden","pharmacy-harbour","pharmacy-oakfield"]}),
      request("hub","pharmacy-linden","Is the sample item available for in-store pickup?"),
      request("hub","pharmacy-harbour","Which collection options are available for the sample item?"),
      request("hub","pharmacy-oakfield","Is the sample item available for after-hours collection?"),
      step("pharmacy-harbour","hub","Compare replies in the hub","The assistant collects the generic stock answers.",{options:["Linden · counter","Harbourside · locker","Oakfield · after-hours"]}),
      step("clinic","pharmacy-harbour","Send to the chosen pharmacy","The clinic signs the prescription only after the patient confirms the destination.",{event:"prescriptions.inbox",reference:"RX-DEMO",destination:"pharmacy-harbour"},"Choose Harbourside in the demo"),
      step("pharmacy-harbour","hub","Show the collection option","The patient sees the simulated locker collection.",{collection:"locker",status:"ready in sample"})
    ]},
    "Insurance claim": {prompt:"Prepare a claim for the sample clinic visit.",steps:[
      step("clinic","registry","Add a bill copy to the claim basket","The provider writes a copy to the registry basket.",{event:"basket.add",item:"sample clinic visit",amount:"£48.00"}),
      step("hub","registry","Review selected documents","The patient chooses what to include. This sample selection includes the visit receipt.",{include:["visit receipt"],optional:["referral letter"]},"Confirm selected documents"),
      step("registry","insurer","Send the patient-submitted claim","The registry signs the claim with the approved scope.",{event:"claim.submit",documents:["visit receipt"]}),
      step("insurer","registry","Return the review status","The insurer sends the decision or a document request back through the registry.",{status:"received",reply:"waiting for sample review"}),
      step("registry","hub","Show the status","The patient can follow the claim in the hub.",{claim:"DEMO-CLAIM",status:"received"})
    ]},
    "Blood request": {prompt:"Follow the hospital’s sample blood-supply request.",steps:[
      step("hospital","registry","Verify supply partners","The hospital checks both partner listings.",{operation:"providers.verify",providers:["bloodbank","donors"]}),
      step("hospital","bloodbank","Ask about sample inventory","The verified request carries collection and inventory details for the scenario.",{event:"requests.inbox",reference:"BLOOD-DEMO"}),
      step("bloodbank","hospital","Return the stock response","The blood centre replies to the hospital through the verified route.",{inventory:"sample supply reviewed"}),
      step("hospital","donors","Send the donor coordination request","The donor circle receives a signed request limited to the collection logistics.",{event:"requests.inbox",collection:"Alderbrook sample clinic"}),
      step("donors","donors","Invite a matching volunteer","Invited donors choose whether to participate and whether to share contact details.",{decision:"pending sample volunteer"},"Accept as sample donor"),
      step("donors","hospital","Return the volunteer response","Only the authorized coordination result goes back to the hospital.",{status:"a sample volunteer accepted"})
    ]},
    "Unverified site": {prompt:"Ask an unverified provider about availability.",steps:[
      step("hub","registry","Check the requested origin","The coordinator checks the destination before sending any question.",{operation:"providers.verify",provider:"unverified.example.invalid"}),
      step("registry","hub","Reject the unverified destination","The registry returns an unverified result. The sample message is held at the hub.",{verified:false,delivery:"blocked before agent call"})
    ]}
  };
})();
