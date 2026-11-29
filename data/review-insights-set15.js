window.REVIEW_INSIGHTS.sets["local-set-15"] = {
  "title": "Local Mock Set 15",
  "note": "29 Nov 2026 · 59/65 (90.8%) · 6 wrong · 3 Explain More, 2 English Unclear, 3 Concept / Recall Gap, 0 Clue / Distractor Gap; flags may overlap.",
  "items": [
    {
      "questionId": 20,
      "key": "local-set-15:q20",
      "topic": "Broad best-practice checks → Trusted Advisor; utilization-based resource recommendations → Compute Optimizer",
      "type": "confidence",
      "rawFlags": [
        "🟡 Explain More"
      ],
      "reviewedCauses": [
        "confidence"
      ],
      "note": "Raw flag from submitted review; actual reasoning not independently confirmed."
    },
    {
      "questionId": 26,
      "key": "local-set-15:q26",
      "topic": "Full virtual desktop → WorkSpaces; streamed application → AppStream 2.0; secure browser → WorkSpaces Secure Browser",
      "type": "confidence",
      "rawFlags": [
        "🟡 Explain More"
      ],
      "reviewedCauses": [
        "confidence"
      ],
      "note": "Raw flag from submitted review; actual reasoning not independently confirmed."
    },
    {
      "questionId": 26,
      "key": "local-set-15:q26",
      "topic": "Full virtual desktop → WorkSpaces; streamed application → AppStream 2.0; secure browser → WorkSpaces Secure Browser",
      "type": "concept",
      "rawFlags": [
        "🧠 Concept / Recall Gap"
      ],
      "reviewedCauses": [
        "concept"
      ],
      "note": "Raw flag from submitted review; actual reasoning not independently confirmed."
    },
    {
      "questionId": 38,
      "key": "local-set-15:q38",
      "topic": "Live hybrid file share backed by S3 → Storage Gateway; data transfer → DataSync",
      "type": "language",
      "rawFlags": [
        "📘 English Unclear"
      ],
      "reviewedCauses": [
        "language"
      ],
      "note": "Raw flag from submitted review; actual reasoning not independently confirmed."
    },
    {
      "questionId": 48,
      "key": "local-set-15:q48",
      "topic": "Share supported resources such as subnets across accounts → RAM",
      "type": "concept",
      "rawFlags": [
        "🧠 Concept / Recall Gap"
      ],
      "reviewedCauses": [
        "concept"
      ],
      "note": "Raw flag from submitted review; actual reasoning not independently confirmed."
    },
    {
      "questionId": 49,
      "key": "local-set-15:q49",
      "topic": "Business outcomes and value realization → CAF Business Perspective",
      "type": "language",
      "rawFlags": [
        "📘 English Unclear"
      ],
      "reviewedCauses": [
        "language"
      ],
      "note": "Raw flag from submitted review; actual reasoning not independently confirmed."
    },
    {
      "questionId": 57,
      "key": "local-set-15:q57",
      "topic": "Managed encryption keys → KMS; dedicated HSM → CloudHSM; TLS certificates → ACM",
      "type": "confidence",
      "rawFlags": [
        "🟡 Explain More"
      ],
      "reviewedCauses": [
        "confidence"
      ],
      "note": "Raw flag from submitted review; actual reasoning not independently confirmed."
    },
    {
      "questionId": 65,
      "key": "local-set-15:q65",
      "topic": "Managed Microsoft Active Directory → Directory Service; customer-facing authentication → Cognito",
      "type": "concept",
      "rawFlags": [
        "🧠 Concept / Recall Gap"
      ],
      "reviewedCauses": [
        "concept"
      ],
      "note": "Raw flag from submitted review; actual reasoning not independently confirmed."
    }
  ],
  "details": [
    {
      "questionId": 5,
      "result": "Wrong",
      "topic": "Evaluate resource configuration against rules → AWS Config; WAF filters HTTP requests",
      "question": "A company wants to apply a rule that identifies security groups allowing unrestricted SSH access. Which service evaluates that resource configuration?",
      "questionTh": "บริษัทต้องการ Rule ตรวจ Security Groups ที่เปิด SSH ไม่จำกัดแหล่งที่มา บริการใดประเมิน Configuration",
      "selected": "B. AWS WAF",
      "correct": "C. AWS Config",
      "rawFlags": [],
      "reviewedCauses": [],
      "diagnosis": "คำตอบไม่ตรง Requirement หลัก ไม่ทราบเหตุผลจริงขณะเลือก",
      "memoryCue": "Evaluate resource configuration against rules → AWS Config; WAF filters HTTP requests",
      "notes": [
        "Config ใช้ Rules ประเมิน Resource Configuration; CloudTrail บันทึก API, WAF กรอง Web Requests และ Inspector เน้น Vulnerabilities",
        "❌ A. AWS CloudTrail — CloudTrail ติดตาม API activity ว่าใครทำอะไร แต่ไม่ได้ประเมิน configuration compliance เทียบ rules ตามเวลา",
        "❌ B. AWS WAF — กรอง HTTP(S) requests ตาม web ACL rules เช่น บล็อก HTTP request ที่มีรูปแบบ SQL injection",
        "✅ C. AWS Config — Config ใช้ Rules ประเมิน Resource Configuration; CloudTrail บันทึก API, WAF กรอง Web Requests และ Inspector เน้น Vulnerabilities",
        "❌ D. Amazon Inspector — สแกนช่องโหว่ของ workload ที่รองรับ เช่น ตรวจพบ CVE ใน EC2 หรือ ECR container image"
      ]
    },
    {
      "questionId": 10,
      "result": "Wrong",
      "topic": "Text-to-speech → Polly; speech-to-text → Transcribe; language translation → Translate",
      "question": "A voice application needs to turn text responses into spoken audio and translate written messages between languages. Which TWO AI services provide these features? (Select TWO.)",
      "questionTh": "แอปเสียงต้องแปลงคำตอบข้อความเป็นเสียงพูดและแปลข้อความระหว่างภาษา สองบริการใด",
      "selected": "E. Amazon Transcribe, C. Amazon Translate",
      "correct": "B. Amazon Polly, C. Amazon Translate",
      "rawFlags": [],
      "reviewedCauses": [],
      "diagnosis": "คำตอบไม่ตรง Requirement หลัก ไม่ทราบเหตุผลจริงขณะเลือก",
      "memoryCue": "Text-to-speech → Polly; speech-to-text → Transcribe; language translation → Translate",
      "notes": [
        "Polly ทำ Text-to-Speech ส่วน Translate แปลภาษา; Transcribe ทำ Speech-to-Text, Lex ทำ Chatbot และ Comprehend วิเคราะห์ภาษา",
        "❌ A. Amazon Lex — สร้าง conversational interfaces",
        "✅ B. Amazon Polly — Polly ทำ Text-to-Speech ส่วน Translate แปลภาษา; Transcribe ทำ Speech-to-Text, Lex ทำ Chatbot และ Comprehend วิเคราะห์ภาษา",
        "✅ C. Amazon Translate — Polly ทำ Text-to-Speech ส่วน Translate แปลภาษา; Transcribe ทำ Speech-to-Text, Lex ทำ Chatbot และ Comprehend วิเคราะห์ภาษา",
        "❌ D. Amazon Comprehend — บริการ NLP วิเคราะห์ข้อความ เช่น Sentiment, Entities และ Key Phrases",
        "❌ E. Amazon Transcribe — แปลง Speech/Audio เป็น Text"
      ]
    },
    {
      "questionId": 20,
      "result": "Wrong",
      "topic": "Broad best-practice checks → Trusted Advisor; utilization-based resource recommendations → Compute Optimizer",
      "question": "An engineer wants recommendations across cost, security, performance and service quotas based on AWS best-practice checks. Which service provides these recommendations?",
      "questionTh": "Engineer ต้องการคำแนะนำด้าน Cost, Security, Performance และ Service Quotas จาก AWS Best-practice Checks ใช้บริการใด",
      "selected": "B. AWS Compute Optimizer",
      "correct": "D. AWS Trusted Advisor",
      "rawFlags": [
        "🟡 Explain More"
      ],
      "reviewedCauses": [
        "confidence"
      ],
      "diagnosis": "คำตอบไม่ตรง Requirement หลัก ไม่ทราบเหตุผลจริงขณะเลือก",
      "memoryCue": "Broad best-practice checks → Trusted Advisor; utilization-based resource recommendations → Compute Optimizer",
      "notes": [
        "Trusted Advisor ตรวจ Best-practice Checks หลายด้าน; Compute Optimizer เน้น Resource Recommendations จาก Utilization และ WA Tool ใช้ Review Workload",
        "❌ A. AWS Well-Architected Tool — ประเมิน workloads เทียบ best practices",
        "❌ B. AWS Compute Optimizer — แนะนำขนาด/ประเภท Compute Resources จาก Utilization Metrics",
        "❌ C. AWS Health Dashboard — แสดงเหตุการณ์ AWS ที่กระทบทรัพยากรหรือบริการ",
        "✅ D. AWS Trusted Advisor — Trusted Advisor ตรวจ Best-practice Checks หลายด้าน; Compute Optimizer เน้น Resource Recommendations จาก Utilization และ WA Tool ใช้ Review Workload"
      ]
    },
    {
      "questionId": 26,
      "result": "Correct",
      "topic": "Full virtual desktop → WorkSpaces; streamed application → AppStream 2.0; secure browser → WorkSpaces Secure Browser",
      "question": "A remote employee needs a complete managed virtual desktop, whereas another needs only one streamed desktop application. Which TWO services meet the respective requirements? (Select TWO.)",
      "questionTh": "พนักงาน Remote ต้องการ Virtual Desktop ทั้งเครื่อง ส่วนอีกคนต้องการ Stream เพียง Desktop App เดียว สองบริการใด",
      "selected": "E. Amazon WorkSpaces, C. Amazon AppStream 2.0",
      "correct": "E. Amazon WorkSpaces, C. Amazon AppStream 2.0",
      "rawFlags": [
        "🟡 Explain More",
        "🧠 Concept / Recall Gap"
      ],
      "reviewedCauses": [
        "confidence",
        "concept"
      ],
      "diagnosis": "ตอบถูกแต่มี Flag สำหรับทบทวน",
      "memoryCue": "Full virtual desktop → WorkSpaces; streamed application → AppStream 2.0; secure browser → WorkSpaces Secure Browser",
      "notes": [
        "WorkSpaces ให้ Virtual Desktop ส่วน AppStream 2.0 ให้ Application Streaming; Secure Browser ใช้ Web Browsing และ Client VPN เชื่อม Network",
        "❌ A. Amazon Connect — cloud contact center",
        "❌ B. Amazon WorkSpaces Secure Browser — Managed Browser แบบ Session Isolation สำหรับเข้าถึง Web Applications อย่างปลอดภัย",
        "✅ C. Amazon AppStream 2.0 — WorkSpaces ให้ Virtual Desktop ส่วน AppStream 2.0 ให้ Application Streaming; Secure Browser ใช้ Web Browsing และ Client VPN เชื่อม Network",
        "❌ D. AWS Client VPN — Managed VPN ให้ Remote Users/Devices เชื่อม AWS Networks จาก Client",
        "✅ E. Amazon WorkSpaces — WorkSpaces ให้ Virtual Desktop ส่วน AppStream 2.0 ให้ Application Streaming; Secure Browser ใช้ Web Browsing และ Client VPN เชื่อม Network"
      ]
    },
    {
      "questionId": 38,
      "result": "Correct",
      "topic": "Live hybrid file share backed by S3 → Storage Gateway; data transfer → DataSync",
      "question": "A branch office must continue mounting its familiar local file share while the data is backed by cloud object storage. Which service provides the hybrid interface?",
      "questionTh": "สำนักงานสาขาต้อง Mount Local File Share แบบเดิมต่อไปโดยมี Cloud Object Storage รองรับ บริการใดให้ Hybrid Interface",
      "selected": "A. AWS Storage Gateway",
      "correct": "A. AWS Storage Gateway",
      "rawFlags": [
        "📘 English Unclear"
      ],
      "reviewedCauses": [
        "language"
      ],
      "diagnosis": "ตอบถูกแต่มี Flag สำหรับทบทวน",
      "memoryCue": "Live hybrid file share backed by S3 → Storage Gateway; data transfer → DataSync",
      "notes": [
        "Storage Gateway ให้ Hybrid File/Volume/Tape Interface; DataSync เน้นย้ายข้อมูลและ Backup เน้นนโยบายสำรองข้อมูล",
        "✅ A. AWS Storage Gateway — Storage Gateway ให้ Hybrid File/Volume/Tape Interface; DataSync เน้นย้ายข้อมูลและ Backup เน้นนโยบายสำรองข้อมูล",
        "❌ B. Amazon EFS — shared elastic file system สำหรับ Linux workloads เช่น ให้หลาย Linux EC2 mount file system เดียวกัน",
        "❌ C. AWS Backup — รวมศูนย์การตั้งค่า backup policies",
        "❌ D. AWS DataSync — ย้ายข้อมูลระหว่าง storage locations แบบ online"
      ]
    },
    {
      "questionId": 48,
      "result": "Correct",
      "topic": "Share supported resources such as subnets across accounts → RAM",
      "question": "A centralized IT team shares approved subnets with member accounts without transferring ownership of the VPC. Which service supports this sharing?",
      "questionTh": "ทีม IT กลางต้องแชร์ Subnet ที่อนุมัติให้ Member Accounts โดยไม่โอน Ownership ของ VPC ใช้บริการใด",
      "selected": "D. AWS Resource Access Manager",
      "correct": "D. AWS Resource Access Manager",
      "rawFlags": [
        "🧠 Concept / Recall Gap"
      ],
      "reviewedCauses": [
        "concept"
      ],
      "diagnosis": "ตอบถูกแต่มี Flag สำหรับทบทวน",
      "memoryCue": "Share supported resources such as subnets across accounts → RAM",
      "notes": [
        "RAM แชร์ Supported Resources ข้าม Accounts; Organizations จัดบัญชี, Control Tower จัด Landing Zone และ Access Analyzer วิเคราะห์สิทธิ์",
        "❌ A. AWS Organizations — จัดกลุ่มบัญชีและใช้ governance / consolidated billing",
        "❌ B. IAM Access Analyzer — วิเคราะห์ resource access และ external access",
        "❌ C. AWS Control Tower — ตั้งค่าและกำกับ multi-account landing zone",
        "✅ D. AWS Resource Access Manager — RAM แชร์ Supported Resources ข้าม Accounts; Organizations จัดบัญชี, Control Tower จัด Landing Zone และ Access Analyzer วิเคราะห์สิทธิ์"
      ]
    },
    {
      "questionId": 49,
      "result": "Correct",
      "topic": "Business outcomes and value realization → CAF Business Perspective",
      "question": "Before migration, leaders prioritize cloud investments according to expected business outcomes and value realization. Which CAF perspective is primarily concerned?",
      "questionTh": "ก่อน Migration ผู้บริหารจัดลำดับการลงทุนตาม Business Outcomes และ Value ตรง CAF Perspective ใด",
      "selected": "C. Business Perspective",
      "correct": "C. Business Perspective",
      "rawFlags": [
        "📘 English Unclear"
      ],
      "reviewedCauses": [
        "language"
      ],
      "diagnosis": "ตอบถูกแต่มี Flag สำหรับทบทวน",
      "memoryCue": "Business outcomes and value realization → CAF Business Perspective",
      "notes": [
        "Business Perspective เชื่อม Cloud Investment กับผลลัพธ์ทางธุรกิจ; Governance เน้น Risk และการกำกับดูแล People เน้นบุคลากร Platform เน้นเทคโนโลยี",
        "❌ A. Governance Perspective — AWS CAF มุมมองการบริหาร Risk, Policies, Controls และ Compliance ขององค์กร",
        "❌ B. People Perspective — AWS CAF มุมมอง Skills, Roles, Culture และ Organizational Change",
        "✅ C. Business Perspective — Business Perspective เชื่อม Cloud Investment กับผลลัพธ์ทางธุรกิจ; Governance เน้น Risk และการกำกับดูแล People เน้นบุคลากร Platform เน้นเทคโนโลยี",
        "❌ D. Platform Perspective — AWS CAF มุมมอง Architecture/Infrastructure ของ Cloud Platform"
      ]
    },
    {
      "questionId": 57,
      "result": "Wrong",
      "topic": "Managed encryption keys → KMS; dedicated HSM → CloudHSM; TLS certificates → ACM",
      "question": "A web application needs to encrypt objects at rest using managed cryptographic keys and provision a TLS certificate for its public load balancer. Which TWO services fit? (Select TWO.)",
      "questionTh": "เว็บต้องเข้ารหัส Object at Rest ด้วย Managed Keys และจัดหา TLS Certificate ให้ Public Load Balancer สองบริการใด",
      "selected": "C. AWS CloudHSM, B. AWS Certificate Manager",
      "correct": "E. AWS KMS, B. AWS Certificate Manager",
      "rawFlags": [
        "🟡 Explain More"
      ],
      "reviewedCauses": [
        "confidence"
      ],
      "diagnosis": "คำตอบไม่ตรง Requirement หลัก ไม่ทราบเหตุผลจริงขณะเลือก",
      "memoryCue": "Managed encryption keys → KMS; dedicated HSM → CloudHSM; TLS certificates → ACM",
      "notes": [
        "KMS จัดการ Encryption Keys แบบ Managed; ACM จัด TLS Certificates; CloudHSM เน้น Dedicated HSM และ Secrets Manager เก็บ Secrets",
        "❌ A. AWS Shield — ป้องกันการโจมตี DDoS เช่น ช่วยป้องกันการโจมตี DDoS",
        "✅ B. AWS Certificate Manager — KMS จัดการ Encryption Keys แบบ Managed; ACM จัด TLS Certificates; CloudHSM เน้น Dedicated HSM และ Secrets Manager เก็บ Secrets",
        "❌ C. AWS CloudHSM — Dedicated Hardware Security Modules ที่ลูกค้าควบคุมสำหรับ Cryptographic Keys/Operations",
        "❌ D. AWS Secrets Manager — เก็บและหมุนเวียน secrets เช่น database credentials เช่น เก็บและหมุนเวียน database password",
        "✅ E. AWS KMS — KMS จัดการ Encryption Keys แบบ Managed; ACM จัด TLS Certificates; CloudHSM เน้น Dedicated HSM และ Secrets Manager เก็บ Secrets"
      ]
    },
    {
      "questionId": 60,
      "result": "Wrong",
      "topic": "Private service access → PrivateLink; network-to-network direct routing → VPC Peering",
      "question": "A service provider exposes a private application to another VPC without giving consumers broad network access to the provider VPC. Which service is intended?",
      "questionTh": "Service Provider เปิด Private Application ให้ VPC อื่นโดยไม่ให้ Consumer เข้าถึง Network ผู้ให้บริการทั้ง VPC ใช้บริการใด",
      "selected": "A. VPC peering",
      "correct": "B. AWS PrivateLink",
      "rawFlags": [],
      "reviewedCauses": [],
      "diagnosis": "คำตอบไม่ตรง Requirement หลัก ไม่ทราบเหตุผลจริงขณะเลือก",
      "memoryCue": "Private service access → PrivateLink; network-to-network direct routing → VPC Peering",
      "notes": [
        "PrivateLink เปิด Private Connectivity เฉพาะ Service ผ่าน Endpoint; Peering/TGW เชื่อม Network และ Routing ในวงกว้างกว่า",
        "❌ A. VPC peering — เชื่อมสอง VPC โดยตรงผ่าน Private Routing",
        "✅ B. AWS PrivateLink — PrivateLink เปิด Private Connectivity เฉพาะ Service ผ่าน Endpoint; Peering/TGW เชื่อม Network และ Routing ในวงกว้างกว่า",
        "❌ C. AWS Transit Gateway — เชื่อม VPC และ on-premises networks แบบ hub",
        "❌ D. AWS Direct Connect — dedicated private network connection ไป AWS เช่น ใช้ dedicated network connection เชื่อม data center กับ AWS"
      ]
    },
    {
      "questionId": 61,
      "result": "Wrong",
      "topic": "Flat lease regardless of usage → Fixed expense; usage-dependent charges → Variable expense",
      "question": "An organization pays a flat annual facility lease regardless of how many servers are active. Which economic concept describes the lease payment?",
      "questionTh": "องค์กรจ่ายค่าเช่าสถานที่รายปีเท่าเดิมไม่ว่าเปิด Server กี่เครื่อง แนวคิดค่าใช้จ่ายใด",
      "selected": "D. Variable expense",
      "correct": "B. Fixed expense",
      "rawFlags": [],
      "reviewedCauses": [],
      "diagnosis": "คำตอบไม่ตรง Requirement หลัก ไม่ทราบเหตุผลจริงขณะเลือก",
      "memoryCue": "Flat lease regardless of usage → Fixed expense; usage-dependent charges → Variable expense",
      "notes": [
        "Fixed expense ไม่เปลี่ยนตามปริมาณใช้งานในช่วงที่กำหนด ส่วน Variable expense แปรตามการใช้งาน",
        "❌ A. Capital expenditure — ค่าใช้จ่ายลงทุนล่วงหน้าในสินทรัพย์ เช่น ซื้อ physical servers ก่อนเริ่มใช้งาน",
        "✅ B. Fixed expense — Fixed expense ไม่เปลี่ยนตามปริมาณใช้งานในช่วงที่กำหนด ส่วน Variable expense แปรตามการใช้งาน",
        "❌ C. Economies of scale — ลดต้นทุนต่อหน่วยจากการใช้ทรัพยากรในปริมาณมาก เช่น AWS กระจายต้นทุนโครงสร้างพื้นฐานให้ลูกค้าจำนวนมาก",
        "❌ D. Variable expense — ค่าใช้จ่ายที่เปลี่ยนตามการใช้งาน เช่น จ่ายค่า compute ตามการใช้งานแต่ละเดือน"
      ]
    },
    {
      "questionId": 65,
      "result": "Correct",
      "topic": "Managed Microsoft Active Directory → Directory Service; customer-facing authentication → Cognito",
      "question": "A business needs a managed Microsoft Active Directory environment for Windows workloads rather than a customer-facing authentication service. Which offering fits?",
      "questionTh": "ธุรกิจต้องการ Managed Microsoft AD สำหรับ Windows Workloads ไม่ใช่ Authentication สำหรับลูกค้าแอป บริการใด",
      "selected": "C. AWS Directory Service",
      "correct": "C. AWS Directory Service",
      "rawFlags": [
        "🧠 Concept / Recall Gap"
      ],
      "reviewedCauses": [
        "concept"
      ],
      "diagnosis": "ตอบถูกแต่มี Flag สำหรับทบทวน",
      "memoryCue": "Managed Microsoft Active Directory → Directory Service; customer-facing authentication → Cognito",
      "notes": [
        "Directory Service รองรับ Managed Microsoft AD; Cognito จัด Customer Identities, Identity Center จัด Workforce SSO และ IAM จัดสิทธิ์ AWS",
        "❌ A. Amazon Cognito — จัดการการลงชื่อเข้าใช้ของลูกค้าใน web/mobile applications",
        "❌ B. AWS IAM — กำหนด identities, roles และสิทธิ์เข้าถึง AWS เช่น กำหนด IAM policy ให้ application อ่าน S3 ได้",
        "✅ C. AWS Directory Service — Directory Service รองรับ Managed Microsoft AD; Cognito จัด Customer Identities, Identity Center จัด Workforce SSO และ IAM จัดสิทธิ์ AWS",
        "❌ D. IAM Identity Center — จัดการการเข้าถึงหลายบัญชีสำหรับ workforce เช่น ให้พนักงานใช้ SSO เข้า AWS accounts"
      ]
    }
  ],
  "englishNotes": [
    {
      "questionId": 38,
      "phrase": "A branch office must continue mounting its familiar local file share while the data is backed by cloud object storage. Which service provides the hybrid interface?",
      "translation": "สำนักงานสาขาต้อง Mount Local File Share แบบเดิมต่อไปโดยมี Cloud Object Storage รองรับ บริการใดให้ Hybrid Interface"
    },
    {
      "questionId": 49,
      "phrase": "Before migration, leaders prioritize cloud investments according to expected business outcomes and value realization. Which CAF perspective is primarily concerned?",
      "translation": "ก่อน Migration ผู้บริหารจัดลำดับการลงทุนตาม Business Outcomes และ Value ตรง CAF Perspective ใด"
    }
  ]
};
window.REVIEW_INSIGHTS.history.push({"setId":"local-set-15","label":"Local Mock Set 15 · 29 Nov 2026","score":59,"total":65,"percent":91,"confidence":3,"language":2,"concept":3,"clue":0});
