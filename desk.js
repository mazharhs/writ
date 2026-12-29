/* Old section → new section (IPC → BNS, CrPC → BNSS, Evidence Act → BSA). In force since 1 July 2024 */
const CONV=["IPC|34|BNS|3(5)|Common intention","IPC|107|BNS|45|Abetment","IPC|120B|BNS|61(2)|Criminal conspiracy","IPC|124A|BNS|152|Sedition is gone; 152 punishes acts endangering sovereignty, unity and integrity","IPC|141|BNS|189|Unlawful assembly","IPC|144 (order)|BNSS|163|Prohibitory orders were CrPC 144; now BNSS 163","IPC|147|BNS|191(2)|Rioting","IPC|153A|BNS|196|Promoting enmity between groups","IPC|166A|BNS|199|Public servant disobeying law, including not recording some FIRs","IPC|171B/171E|BNS|170/173|Bribery at elections","IPC|188|BNS|223|Disobeying a public servant’s order","IPC|268|BNS|270|Public nuisance","IPC|279|BNS|281|Rash driving","IPC|295A|BNS|299|Outraging religious feelings","IPC|302|BNS|103|Murder","IPC|304|BNS|105|Culpable homicide","IPC|304A|BNS|106(1)|Death by negligence","IPC|304B|BNS|80|Dowry death","IPC|307|BNS|109|Attempt to murder","IPC|323|BNS|115(2)|Causing hurt","IPC|325|BNS|117(2)|Causing grievous hurt","IPC|326A|BNS|124(1)|Acid attack","IPC|341|BNS|126(2)|Wrongful restraint","IPC|342|BNS|127(2)|Wrongful confinement","IPC|354|BNS|74|Assault to outrage a woman’s modesty","IPC|354A|BNS|75|Sexual harassment","IPC|354C|BNS|77|Voyeurism","IPC|354D|BNS|78|Stalking","IPC|363|BNS|137(2)|Kidnapping","IPC|370|BNS|143|Trafficking","IPC|375/376|BNS|63/64|Rape","IPC|377|—|—|No equivalent in the BNS","IPC|378/379|BNS|303|Theft","IPC|384|BNS|308|Extortion","IPC|392|BNS|309|Robbery","IPC|395|BNS|310|Dacoity","IPC|403|BNS|314|Dishonest misappropriation","IPC|406|BNS|316|Criminal breach of trust","IPC|411|BNS|317|Stolen property","IPC|419|BNS|319|Cheating by personation","IPC|420|BNS|318(4)|Cheating","IPC|427|BNS|324|Mischief causing damage","IPC|447/448|BNS|329|Criminal trespass and house-trespass","IPC|463/465|BNS|336|Forgery","IPC|494|BNS|82|Bigamy","IPC|497|—|—|Adultery; struck down in 2018","IPC|498A|BNS|85|Cruelty by husband or relatives","IPC|499/500|BNS|356|Defamation","IPC|504|BNS|352|Intentional insult","IPC|506|BNS|351|Criminal intimidation","IPC|509|BNS|79|Insulting a woman’s modesty","NEW|—|BNS|111|Organised crime","NEW|—|BNS|112|Petty organised crime","NEW|—|BNS|304|Snatching","NEW|—|BNS|69|Sex by deceit or false promise","CrPC|41A|BNSS|35(3)|Notice to appear instead of arrest","CrPC|50|BNSS|47|Told the grounds of arrest","CrPC|57|BNSS|58|24-hour limit","CrPC|125|BNSS|144|Maintenance for wife, children, parents","CrPC|133|BNSS|152|Magistrate’s order to remove a nuisance","CrPC|144|BNSS|163|Prohibitory orders","CrPC|154|BNSS|173|FIR","CrPC|156(3)|BNSS|175(3)|Magistrate orders investigation","CrPC|161|BNSS|180|Statement to police","CrPC|164|BNSS|183|Statement to magistrate","CrPC|167|BNSS|187|Remand and default bail","CrPC|173|BNSS|193|Police report, or chargesheet","CrPC|200|BNSS|223|Complaint to magistrate","CrPC|357A|BNSS|396|Victim compensation","CrPC|436A|BNSS|479|Undertrial release","CrPC|437|BNSS|480|Bail, non-bailable offence","CrPC|438|BNSS|482|Anticipatory bail","CrPC|439|BNSS|483|Bail from Sessions or High Court","CrPC|482|BNSS|528|High Court’s power to quash","IEA|25|BSA|23|Confession to police is not evidence","IEA|65B|BSA|63|Certificate for electronic records"].map(x=>x.split("|")).filter(x=>x[1]!="144 (order)");
/* number|who|when to call|group */
const HELP=["112|Emergency|Police, fire and ambulance, anywhere in India|Now","1930|Cyber fraud|Money just left your account|Now","14416|Tele-MANAS|Any kind of distress, free, day and night. Also 1800-891-4416|Now","181|Women|Violence or harassment, day and night|People","14490|National Commission for Women|Women’s helpline, day and night|People","1098|Child|A child in danger or need|People","14567|Elder line|Abuse, neglect, pension and legal help for elders|People","14566|SC and ST atrocities|Caste violence or humiliation|People","15100|Free legal aid|NALSA; a lawyer if you cannot pay|Law","14454|Tele-Law|Advice before you go to court|Law","1915|Consumer|Bad product, no refund, unfair charge. WhatsApp 8800001915|Money","14448|RBI contact centre|Bank, card, wallet and loan complaints|Money","155255|Insurance|IRDAI’s Bima Bharosa. Also 1800-4254-732|Money","14470|Provident fund|EPFO complaints|Money","1033|National highways|Accident, breakdown, bad road|Road and travel","139|Railways|Security, medical and complaints on a train|Road and travel","1950|Voter helpline|Rolls, voter card, booth|Vote","1064|Anti-corruption|State bureaus in many States|Government","1906|LPG leak|Gas emergency|Now","1933|Narcotics|Report drug trafficking, or ask for help|Law"].map(x=>x.split("|"));
/* deadlines: name|from|number|unit|what it is for|law|note */
const DEAD=["RTI reply|you filed the RTI|30|d|The officer must reply|RTI Act s.7(1)|48 hours if it concerns life or liberty","RTI first appeal|you got the reply, or it fell due|30|d|File your first appeal|RTI Act s.19(1)|Free for central bodies","RTI second appeal|the first appeal order, or when it was due|90|d|Go to the Information Commission|RTI Act s.19(3)|","Cheque bounce: notice|the bank’s return memo reached you|30|d|Send a written demand|NI Act s.138(b)|Miss it and present the cheque again, if still valid","Cheque bounce: time to pay|the drawer received your notice|15|d|Drawer’s last day to pay|NI Act s.138(c)|","Cheque bounce: complaint|the 15 days ran out|1|m|File before the magistrate|NI Act s.142(1)(b)|Delay can be excused for good cause","Consumer complaint|the problem arose|2|y|File on e-Jagriti|Consumer Act s.69|","Consumer appeal|the district order|45|d|Appeal to the State Commission|Consumer Act s.41|","Bank fraud (from 1 Jan 2027)|the transaction|5|d|Tell the bank for zero liability in a third-party breach|RBI Directions, June 2026|Calendar days. Also call 1930","RBI Ombudsman: earliest|you complained to the bank|30|d|You can go to the Ombudsman if there is no reply|RB-IOS 2026|Some products have a longer window","RBI Ombudsman: latest|the bank’s reply, or its 30 days ended|90|d|Last day for the Ombudsman|RB-IOS 2026|","Insurance Ombudsman|the insurer rejected you|1|y|File with the Ombudsman|Ombudsman Rules 2017|Claims up to ₹50 lakh","Motor accident claim|the accident|6|m|File before the MACT|MV Act s.166(3)|The Supreme Court has stayed this limit for now. File in time anyway","Workplace harassment|the last incident|3|m|Complain to the committee|POSH Act s.9|It can extend by three more months","Trademark opposition|the journal advertisement|4|m|Oppose the mark|Trade Marks Act s.21|Cannot be extended","Trademark exam reply|you received the report|30|d|Reply to the registry|TM Rules 2017 r.33|","Patent: complete specification|your provisional filing|12|m|File the complete specification|Patents Act s.9|","Tenant or owner thrown out|you were dispossessed|6|m|Sue to get possession back|Specific Relief Act s.6|Title does not matter here","Money suit|the money fell due|3|y|File a civil suit|Limitation Act 1963|A written acknowledgment restarts it","Election petition|the result|45|d|File in the High Court|RP Act 1951 s.81|","NGT application|the cause first arose|6|m|File before the Green Tribunal|NGT Act s.14|Up to 60 more days for good cause; compensation claims have five years","SARFAESI challenge|the bank’s measure|45|d|Apply to the Debts Recovery Tribunal|SARFAESI Act s.17|","Final dues after leaving a job|your last day|2|d|Employer must pay wages due|Code on Wages s.17(2)|Working days, so skip holidays","Unpaid wages claim|the wages fell due|3|y|File a claim|Code on Wages s.45|"].map(x=>x.split("|"));
const GLOSS=["Affidavit|A written statement you swear is true, before a notary or oath commissioner.","Anticipatory bail|Bail asked for before arrest.","Bailable|An offence where police must give bail if you offer it.","Caveat|A notice asking a court not to pass an order without hearing you. Lasts 90 days.","Chargesheet|The police’s final report saying there is a case.","Cognizable|Serious enough that police must register an FIR and can arrest without a warrant.","Compoundable|An offence the two sides can legally settle.","Decree|The court’s final decision in a civil case.","Default bail|Bail by right when police miss the chargesheet deadline: 60 days, or 90 for the gravest offences.","Ex parte|Decided with one side absent.","FIR|First Information Report. The first record of a cognizable offence.","Habeas corpus|“Produce the person.” Frees someone held illegally.","Mandamus|“We command.” Orders an authority to do its duty.","Certiorari|Quashes an order made without power.","Prohibition|Stops a lower court or tribunal midway.","Quo warranto|“By what authority?” Tests someone’s right to a public office.","Injunction|A court order to stop, or to do, something.","Interim order|Temporary protection while the case runs.","Jurisdiction|Which court can hear you: by place, value and subject.","Legal notice|A formal letter stating your demand before a case.","Limitation|The time limit to file. Late usually means lost.","Lok Adalat|A settlement court. No fee, and its award is final.","Locus standi|Your standing to bring the case.","NC report|Record of a non-cognizable offence. Police need a magistrate’s permission to investigate.","PIL|Public interest litigation, filed for people beyond yourself.","Pro bono|A lawyer working free.","Remand|Sending an accused to police or jail custody.","Stay|An order freezing another order.","Sub judice|Pending before a court.","Summons|An order to appear. Do not ignore it.","Suo motu|A court acting on its own.","Undertrial|Someone in jail whose trial is not over.","Vakalatnama|The paper that authorises your lawyer. Read it before signing.","Warrant|A court’s order to arrest or search.","Zero FIR|An FIR any police station must record, wherever the crime happened."].map(x=>x.split("|"));
const LADDER=[["Magistrate or Civil Judge","District town, taluk","Most criminal trials, small suits, cheque cases, domestic violence"],["Sessions or District Court","Each district","Serious crimes, bail, appeals, larger suits"],["High Court","Each State, some shared","Writs under Article 226, appeals, quashing an FIR"],["Supreme Court","New Delhi","Writs under Article 32, special leave, the last word"]];
const SIDE=["Family Court|Marriage, custody, maintenance","Consumer Commission|Goods and services","MACT|Road accident claims","RERA|Builders and flats","Lok Adalat|Settlement, no fee","Labour authority|Wages, dismissal","NGT|Pollution, waste, trees","DRT|Bank recovery","CAT|Central government staff","NCLT|Companies, insolvency"].map(x=>x.split("|"));
/* drafts: id,title,to,fields[id,label,placeholder,type],body(function) */
const v=(f,k,p)=>(f[k]||"").trim()||`[${p}]`;
const DRAFTS=[
{id:"rti",t:"RTI application",s:"Any central or State public authority",f:[["name","Your name"],["addr","Your address and phone","","a"],["off","Public authority","Municipal Corporation, Works Dept"],["topic","Subject","Repair of MG Road, Ward 12"],["q","What you want, one point per line","Copies of work orders since April\nName of the engineer responsible","a"]],b:f=>`To
The Public Information Officer
${v(f,"off","public authority")}

Subject: Application under Section 6(1) of the Right to Information Act, 2005

Name: ${v(f,"name","your name")}
Address: ${v(f,"addr","your address and phone")}

I am a citizen of India. Please give me the following information about ${v(f,"topic","subject")}:

${(f.q||"[your points]").split("\n").filter(Boolean).map((x,i)=>`${i+1}. ${x}`).join("\n")}

Please send certified copies where I ask for documents. If any part is held by another authority, please transfer it under Section 6(3) within five days and tell me. If you refuse any part, please state the exact clause of Section 8 or 9, the reasons, and the First Appellate Authority’s name and address.

I enclose the prescribed fee of ₹10 (for a State body, the fee under that State’s rules). [If you hold a BPL card, enclose a copy; no fee is due.]

Date and place:
Signature:`},
{id:"fir",t:"Police complaint",s:"Written information for an FIR",f:[["name","Your name"],["addr","Your address and phone","","a"],["ps","Police station","Banjara Hills"],["when","Date, time and place","","a"],["what","What happened, in order","","a"],["who","Accused, if known","Unknown"],["ev","Proof and witnesses","CCTV, photos, two witnesses","a"]],b:f=>`To
The Station House Officer
${v(f,"ps","police station")} Police Station

Subject: Information of an offence, for registration of an FIR under Section 173 of the Bharatiya Nagarik Suraksha Sanhita, 2023

I, ${v(f,"name","your name")}, of ${v(f,"addr","your address and phone")}, report the following.

When and where: ${v(f,"when","date, time, place")}

What happened:
${v(f,"what","facts in order")}

Person or persons responsible: ${v(f,"who","name or description, or “unknown”")}

Proof and witnesses:
${v(f,"ev","list")}

These facts disclose a cognizable offence. Please register an FIR and give me a free copy, as Section 173(2) requires. If the offence happened outside your area, please register a Zero FIR and transfer it. I request that CCTV footage be preserved without delay.

What I have stated is true to my knowledge.

Date:
Signature:`},
{id:"sp",t:"FIR refused: letter to the SP",s:"Next step under BNSS 173(4)",f:[["name","Your name"],["addr","Your address and phone","","a"],["dist","District or city",""],["ps","Station that refused",""],["when","When you went, and whom you met","","a"],["what","The offence, briefly","","a"]],b:f=>`By registered post
To
The Superintendent / Deputy Commissioner of Police
${v(f,"dist","district or city")}

Subject: Refusal to register an FIR; request under Section 173(4), Bharatiya Nagarik Suraksha Sanhita, 2023

On ${v(f,"when","date and officer’s name")} I gave information of a cognizable offence at ${v(f,"ps","police station")} Police Station. No FIR was registered.

The offence, in brief:
${v(f,"what","facts")}

In Lalita Kumari v. Government of Uttar Pradesh (2013) the Supreme Court held that registration is mandatory when information discloses a cognizable offence. Please investigate, or direct an investigation, and send me a copy of the FIR.

My original complaint and proof are enclosed. If nothing is done I shall apply to the Magistrate.

${v(f,"name","your name")}
${v(f,"addr","your address and phone")}
Date:
Signature:`},
{id:"bank",t:"Fraud notice to bank",s:"Send it the same day",f:[["name","Account holder"],["last","Last 4 digits only","4417"],["bank","Bank and branch"],["tx","Each transaction: date, time, amount, reference","","a"],["how","How it happened","","a"],["ack","1930 / cybercrime acknowledgment no."]],b:f=>`To
The Branch Manager and Nodal Officer
${v(f,"bank","bank and branch")}

Subject: Fraudulent electronic transactions; request to block, reverse and investigate

I hold the account ending ${v(f,"last","last four digits")}. The following transactions are fraudulent:

${v(f,"tx","date, time, amount, reference")}

How it happened:
${v(f,"how","facts")}

I reported this to 1930 / cybercrime.gov.in. Acknowledgment number: ${v(f,"ack","number")}.

Please:
1. Block my card, UPI and net banking at once.
2. Send a hold request to the beneficiary bank.
3. Apply the RBI’s directions on customer liability in electronic transactions, credit any provisional amount due, and tell me my position in writing.
4. Share your findings. The burden of proving customer liability is on the bank.
5. Give me a complaint number and the date you received this.

${v(f,"name","your name")}
Date and time:`},
{id:"cons",t:"Consumer notice",s:"Before you file on e-Jagriti",f:[["name","Your name"],["addr","Your address and phone","","a"],["co","Company and address","","a"],["item","What you bought, date, amount","Phone, 3 Nov 2026, ₹24,999"],["bad","What went wrong","","a"],["want","What you want","Full refund of ₹24,999 and ₹5,000 for harassment"]],b:f=>`To
${v(f,"co","company and address")}

Subject: Notice of defect / deficiency under the Consumer Protection Act, 2019

I am ${v(f,"name","your name")}, of ${v(f,"addr","your address and phone")}.

I bought: ${v(f,"item","item, date, amount")}

The problem:
${v(f,"bad","facts, and dates you complained")}

This is a defect in goods, a deficiency in service or an unfair trade practice under the Act.

I ask for: ${v(f,"want","refund, replacement, compensation")}

Please do this within 15 days of receiving this notice. If not, I shall complain to the Consumer Commission at your cost.

Copies of the bill and my earlier messages are enclosed.

Date:
Signature:`},
{id:"civic",t:"Civic complaint",s:"Pothole, garbage, light, water",f:[["name","Your name and phone"],["body","Municipal body and ward"],["what","The problem","Open pothole, about 1 m wide"],["where","Exact place and landmark"],["since","Since when","Three weeks"],["risk","Harm or risk","Two riders have fallen","a"],["prev","Earlier complaint numbers"]],b:f=>`To
The Commissioner / Executive Officer
${v(f,"body","municipal body, ward")}

Subject: ${v(f,"what","problem")} at ${v(f,"where","place")}

This has continued since ${v(f,"since","date")}. Harm or risk so far:
${v(f,"risk","facts")}

Earlier complaints: ${v(f,"prev","numbers, or none")}

Upkeep of streets, public health and sanitation are municipal functions under Article 243W and the Twelfth Schedule of the Constitution. Safe public space is part of the right to life under Article 21.

Please repair or clear this within seven days, put up a warning until then, and tell me the name of the officer responsible. You are now on notice of the danger, and this letter may be relied on if anyone is hurt.

Dated photographs are enclosed.

${v(f,"name","your name and phone")}
Date:`},
{id:"chq",t:"Cheque bounce notice",s:"Within 30 days of the return memo",f:[["name","Your name and address","","a"],["who","Drawer’s name and address","","a"],["chq","Cheque no., date, bank, amount","","a"],["why","What the money was for","Loan of ₹1,00,000 given on 2 June","a"],["memo","Return memo date and reason","12 Dec 2026, funds insufficient"]],b:f=>`By registered post with acknowledgment due
To
${v(f,"who","drawer’s name and address")}

Subject: Demand notice under Section 138(b) of the Negotiable Instruments Act, 1881

I, ${v(f,"name","your name and address")}, state:

1. You owed me money for: ${v(f,"why","reason")}
2. To pay it you gave me this cheque: ${v(f,"chq","number, date, bank, amount")}
3. I presented it within its validity. It was returned unpaid. Return memo: ${v(f,"memo","date and reason")}

I demand payment of the full cheque amount within 15 days of receiving this notice. If you do not pay, I shall file a complaint under Section 138, which carries imprisonment up to two years, or a fine up to twice the cheque amount, or both, and shall also seek recovery.

Date:
Signature:`},
{id:"sal",t:"Unpaid salary notice",s:"To your employer",f:[["name","Your name and employee ID"],["co","Employer and address","","a"],["role","Role and dates of work"],["due","What is unpaid","October and November salary, ₹84,000; leave encashment ₹11,000","a"]],b:f=>`To
${v(f,"co","employer and address")}

Subject: Payment of unpaid wages and dues

I am ${v(f,"name","your name and ID")}. I worked as ${v(f,"role","role and dates")}.

The following is unpaid:
${v(f,"due","amounts and months")}

Under Section 17 of the Code on Wages, 2019, wages must be paid on time, and dues on resignation, removal or dismissal within two working days.

Please pay the full amount within seven days and send my payslips, relieving letter and full and final statement. If not, I shall file a claim with the labour authority, which can order compensation on top of the dues.

Date:
Signature:`},
{id:"posh",t:"Workplace harassment complaint",s:"To the Internal or Local Committee",f:[["name","Your name, role and phone"],["org","Employer, or district for the Local Committee"],["who","The person complained against"],["what","Each incident: date, place, what happened","","a"],["ev","Messages, witnesses","","a"],["int","Interim relief you want","Change of reporting line during the inquiry"]],b:f=>`Confidential
To
The Presiding Officer
${v(f,"org","organisation or district")}

Subject: Complaint under Section 9, Sexual Harassment of Women at Workplace Act, 2013

Complainant: ${v(f,"name","your name, role, phone")}
Respondent: ${v(f,"who","name and role")}

Incidents:
${v(f,"what","dates, places, facts")}

Proof and witnesses:
${v(f,"ev","list")}

Under Section 12, I ask for this interim relief: ${v(f,"int","relief")}

Please keep my identity confidential as Section 16 requires, complete the inquiry within 90 days, and give me a copy of the report.

Date:
Signature:`},
{id:"rent",t:"Deposit refund notice",s:"To a landlord",f:[["name","Your name and address","","a"],["ll","Landlord’s name and address","","a"],["flat","Rented place and dates"],["amt","Deposit paid and date"],["upi","How you paid","Bank transfer"]],b:f=>`To
${v(f,"ll","landlord’s name and address")}

Subject: Refund of security deposit

I, ${v(f,"name","your name and address")}, rented ${v(f,"flat","address and dates")}.

I paid a deposit of ${v(f,"amt","amount and date")} by ${v(f,"upi","method")}. I have handed back the keys and vacant possession. All rent is paid.

Please refund the deposit within 15 days. If you deduct anything, please send an itemised list with bills. Ordinary wear is not a deduction.

If you do not reply I shall recover the amount with interest and costs through the rent authority or civil court.

Date:
Signature:`},
{id:"legal",t:"Free legal aid request",s:"To the District Legal Services Authority",f:[["name","Your name and phone"],["dist","District"],["cat","Why you qualify","Woman / SC / ST / child / disability / in custody / low income"],["what","Your problem","","a"]],b:f=>`To
The Secretary
District Legal Services Authority
${v(f,"dist","district")}

Subject: Request for free legal services under Section 12, Legal Services Authorities Act, 1987

I am ${v(f,"name","your name and phone")}. I am entitled because: ${v(f,"cat","category")}

I need help with:
${v(f,"what","facts, any dates or notices")}

Please appoint a panel lawyer, and tell me the lawyer’s name and phone number. If there is a deadline or hearing soon, I request urgent help.

Date:
Signature:`}
];
