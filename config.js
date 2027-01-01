/* EDIT PRICES AND CLINIC DETAILS HERE. Used by the website AND the email function.
   price: number in Naira, or null to show "Contact us for pricing". */
(function (root) {
  const HC = {
    name: "Honey Crown Dental Clinic",
    whatsapp: "2349155119960",
    services: [
      ["consultation","Dental Consultation",5000,"A thorough check of your teeth and gums, with clear advice on next steps.","stethoscope"],
      ["extraction","Routine Tooth Extraction",25000,"Careful removal of a damaged or troublesome tooth with your comfort in mind.","tooth"],
      ["surgical-extraction","Surgical Extraction",100000,"For impacted, broken or complex teeth that need a minor surgical approach.","syringe"],
      ["rct-anterior","Root Canal Treatment (Anterior Tooth)",80000,"Treats infection inside a front tooth so that it can be preserved.","tooth"],
      ["rct-posterior","Root Canal Treatment (Posterior Tooth)",120000,"Treats infection inside a back tooth to help save your natural bite.","tooth"],
      ["zirconia","Zirconia Crown",120000,"A strong, tooth-coloured crown that restores shape and function.","crown"],
      ["pfm","PFM Crown",100000,"Porcelain fused to metal: a durable crown with a natural-looking finish.","crown"],
      ["implant","Dental Implants",null,"A fixed replacement for a missing tooth, anchored in the jawbone. Suitability is confirmed by assessment.","screwdriver"],
      ["filling","Composite Filling",20000,"Tooth-coloured filling to repair decay and small chips.","fill-drip"],
      ["acrylic-denture","Acrylic Denture",25000,"A removable replacement for missing teeth.","teeth","One unit · additional tooth ₦10,000"],
      ["flexible-denture","Flexible Denture",50000,"A lightweight, flexible removable denture for a comfortable fit.","teeth-open","One tooth · additional tooth ₦15,000"],
      ["xray","Periapical X-ray",7000,"A detailed image of a tooth, its root and the surrounding bone.","x-ray"],
      ["scaling","Scaling and Polishing",10000,"Professional cleaning that removes tartar and surface stains.","broom"],
      ["veneers","Dental Veneers",null,"Thin custom covers that refine the look of front teeth.","gem"],
      ["braces","Fixed Orthodontic Appliance (Braces)",1000000,"Braces that gradually guide teeth into better alignment.","teeth"],
      ["removable-ortho","Removable Orthodontic Appliance",150000,"A removable appliance for selected alignment needs.","teeth-open"],
      ["whitening","Teeth Whitening",30000,"Professional whitening for a visibly brighter smile.","wand-magic-sparkles"]
    ].map(([id,name,price,desc,icon,note]) => ({id,name,price,desc,icon,note})),
    money: n => "₦" + Number(n).toLocaleString("en-NG")
  };
  if (typeof module !== "undefined") module.exports = HC; else root.HC = HC;
})(this);
