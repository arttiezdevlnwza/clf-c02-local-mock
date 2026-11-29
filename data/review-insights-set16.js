window.REVIEW_INSIGHTS.sets["local-set-16"] = {
  "title": "Local Mock Set 16",
  "note": "29 Nov 2026 · 51/65 (78.5%) · 14 wrong · 0 Explain More, 2 English Unclear, 1 Concept / Recall Gap, 1 Clue / Distractor Gap; flags may overlap.",
  "items": [
    {
      "questionId": 15,
      "key": "local-set-16:q15",
      "topic": "S3 storage classes differ in retrieval fees, transition charges and minimum storage duration",
      "type": "clue",
      "rawFlags": [
        "🧩 Clue / Distractor Gap"
      ],
      "reviewedCauses": [
        "clue"
      ],
      "note": "Raw flag from submitted review; actual reasoning not independently confirmed."
    },
    {
      "questionId": 19,
      "key": "local-set-16:q19",
      "topic": "Patch management is a shared control, each party patches its own layer",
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
      "questionId": 55,
      "key": "local-set-16:q55",
      "topic": "Current lowest technical support tier for new commercial accounts → Business Support+",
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
      "questionId": 56,
      "key": "local-set-16:q56",
      "topic": "CAF Align assesses capability gaps after Envision",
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
      "questionId": 3,
      "result": "Wrong",
      "topic": "RDS host OS → AWS; customer controls data access",
      "question": "Which statement describes the responsibility change when a customer moves a self-managed EC2 database to Amazon RDS?",
      "questionTh": "เมื่อย้าย Database ที่ดูแลเองบน EC2 ไป RDS ความรับผิดชอบเปลี่ยนอย่างไร",
      "selected": "D. The customer continues patching the RDS host OS",
      "correct": "C. AWS takes over underlying OS maintenance while the customer manages data access",
      "rawFlags": [],
      "reviewedCauses": [],
      "diagnosis": "คำตอบไม่ตรง Requirement หลัก ไม่ทราบเหตุผลจริงขณะเลือก",
      "memoryCue": "RDS host OS → AWS; customer controls data access",
      "notes": [
        "RDS เป็น Managed Database ที่ AWS ดูแล Infrastructure และ OS ส่วนลูกค้ายังรับผิดชอบข้อมูล การตั้งค่าและสิทธิ์",
        "❌ A. The customer becomes responsible for the physical database server — Physical Infrastructure เป็นหน้าที่ AWS",
        "❌ B. AWS takes over all database user authorization — สิทธิ์ Database ยังเป็นหน้าที่ลูกค้า",
        "✅ C. AWS takes over underlying OS maintenance while the customer manages data access — RDS เป็น Managed Database ที่ AWS ดูแล Infrastructure และ OS ส่วนลูกค้ายังรับผิดชอบข้อมูล การตั้งค่าและสิทธิ์",
        "❌ D. The customer continues patching the RDS host OS — AWS ดูแล Host OS ของ RDS"
      ]
    },
    {
      "questionId": 12,
      "result": "Wrong",
      "topic": "Per-user fee varies with usage; fixed lease remains fixed",
      "question": "A company pays a software fee per active user and a fixed building lease. Which TWO classifications are accurate? (Select TWO.)",
      "questionTh": "บริษัทจ่าย Software ตามจำนวนผู้ใช้จริงและค่าเช่าอาคารคงที่ การจัดประเภทใดถูกสองข้อ",
      "selected": "B. A flat building lease is a fixed expense, A. Per-user fees are always capital expenditure",
      "correct": "C. Per-user fees are variable expenses, B. A flat building lease is a fixed expense",
      "rawFlags": [],
      "reviewedCauses": [],
      "diagnosis": "คำตอบไม่ตรง Requirement หลัก ไม่ทราบเหตุผลจริงขณะเลือก",
      "memoryCue": "Per-user fee varies with usage; fixed lease remains fixed",
      "notes": [
        "Fixed/Variable แยกจากพฤติกรรมต้นทุนตามปริมาณใช้งาน ส่วน CapEx/OpEx เป็นอีกมิติการจำแนกค่าใช้จ่าย",
        "❌ A. Per-user fees are always capital expenditure — ไม่ใช่การซื้อสินทรัพย์โดยอัตโนมัติ",
        "✅ B. A flat building lease is a fixed expense — Fixed/Variable แยกจากพฤติกรรมต้นทุนตามปริมาณใช้งาน ส่วน CapEx/OpEx เป็นอีกมิติการจำแนกค่าใช้จ่าย",
        "✅ C. Per-user fees are variable expenses — Fixed/Variable แยกจากพฤติกรรมต้นทุนตามปริมาณใช้งาน ส่วน CapEx/OpEx เป็นอีกมิติการจำแนกค่าใช้จ่าย",
        "❌ D. A flat lease is variable because usage changes — ยอดค่าเช่าไม่เปลี่ยนตาม Usage",
        "❌ E. Both expenses are economies of scale — Economies of scale คือผลด้านต้นทุนต่อหน่วยเมื่อขนาดเพิ่ม"
      ]
    },
    {
      "questionId": 15,
      "result": "Wrong",
      "topic": "S3 storage classes differ in retrieval fees, transition charges and minimum storage duration",
      "question": "Which TWO statements about S3 storage pricing are generally correct? (Select TWO.)",
      "questionTh": "สองข้อความใดเกี่ยวกับราคาของ S3 Storage ถูกต้องโดยทั่วไป",
      "selected": "A. Transitions between classes always incur no requests charges, E. Every class has identical storage and retrieval rates",
      "correct": "C. Infrequent-access classes may charge retrieval fees, B. Archival classes may have minimum storage durations",
      "rawFlags": [
        "🧩 Clue / Distractor Gap"
      ],
      "reviewedCauses": [
        "clue"
      ],
      "diagnosis": "คำตอบไม่ตรง Requirement หลัก ไม่ทราบเหตุผลจริงขณะเลือก",
      "memoryCue": "S3 storage classes differ in retrieval fees, transition charges and minimum storage duration",
      "notes": [
        "เลือก Storage Class จาก Total Cost ตาม Access Pattern ไม่ใช่ราคาเก็บต่อ GB อย่างเดียว เพราะมี Retrieval และ Minimum Duration",
        "❌ A. Transitions between classes always incur no requests charges — Transition อาจมีค่า Request ตามเงื่อนไข",
        "✅ B. Archival classes may have minimum storage durations — เลือก Storage Class จาก Total Cost ตาม Access Pattern ไม่ใช่ราคาเก็บต่อ GB อย่างเดียว เพราะมี Retrieval และ Minimum Duration",
        "✅ C. Infrequent-access classes may charge retrieval fees — เลือก Storage Class จาก Total Cost ตาม Access Pattern ไม่ใช่ราคาเก็บต่อ GB อย่างเดียว เพราะมี Retrieval และ Minimum Duration",
        "❌ D. The lowest storage rate always yields the lowest total cost — ต้องนับ Retrieval Requests และ Duration ด้วย",
        "❌ E. Every class has identical storage and retrieval rates — ราคาแต่ละ Class แตกต่างกัน"
      ]
    },
    {
      "questionId": 19,
      "result": "Correct",
      "topic": "Patch management is a shared control, each party patches its own layer",
      "question": "Which responsibility is shared in different ways by AWS and its customers under the shared responsibility model?",
      "questionTh": "หน้าที่ใดเป็น Shared Control ที่ AWS และลูกค้าดำเนินการคนละขอบเขต",
      "selected": "A. Patch management",
      "correct": "A. Patch management",
      "rawFlags": [
        "📘 English Unclear"
      ],
      "reviewedCauses": [
        "language"
      ],
      "diagnosis": "ตอบถูกแต่มี Flag สำหรับทบทวน",
      "memoryCue": "Patch management is a shared control, each party patches its own layer",
      "notes": [
        "Patch management เป็น Shared Control เพราะแต่ละฝ่าย Patch ใน Layer ที่รับผิดชอบ โดยขอบเขตขึ้นกับบริการ",
        "✅ A. Patch management — Patch management เป็น Shared Control เพราะแต่ละฝ่าย Patch ใน Layer ที่รับผิดชอบ โดยขอบเขตขึ้นกับบริการ",
        "❌ B. AWS-owned network hardware replacement — AWS รับผิดชอบ Hardware",
        "❌ C. Customer application business logic — ลูกค้ารับผิดชอบ Logic ของแอป",
        "❌ D. Physical data-center perimeter security — AWS รับผิดชอบสถานที่จริง"
      ]
    },
    {
      "questionId": 23,
      "result": "Wrong",
      "topic": "Versioning retains versions; Object Lock protects versions against deletion",
      "question": "Which TWO S3 mechanisms address different goals of retaining previous object versions and preventing deletion of protected versions? (Select TWO.)",
      "questionTh": "สองกลไก S3 ใดช่วยเก็บ Version ก่อนหน้าและป้องกันลบ Version ที่ได้รับการปกป้องตามลำดับ",
      "selected": "C. S3 Lifecycle transition, D. S3 Versioning",
      "correct": "D. S3 Versioning, E. S3 Object Lock",
      "rawFlags": [],
      "reviewedCauses": [],
      "diagnosis": "คำตอบไม่ตรง Requirement หลัก ไม่ทราบเหตุผลจริงขณะเลือก",
      "memoryCue": "Versioning retains versions; Object Lock protects versions against deletion",
      "notes": [
        "Versioning ช่วยกู้คืน Version ก่อนหน้า ส่วน Object Lock บังคับการปกป้อง Version ตาม Retention หรือ Legal Hold ที่ตั้งไว้",
        "❌ A. S3 Cross-Region Replication alone — ทำสำเนาข้าม Region ไม่ใช่ Retention Lock โดยตัวเอง",
        "❌ B. S3 Transfer Acceleration — เร่ง Transfer",
        "❌ C. S3 Lifecycle transition — เปลี่ยน Storage Class ตามกฎ",
        "✅ D. S3 Versioning — Versioning ช่วยกู้คืน Version ก่อนหน้า ส่วน Object Lock บังคับการปกป้อง Version ตาม Retention หรือ Legal Hold ที่ตั้งไว้",
        "✅ E. S3 Object Lock — Versioning ช่วยกู้คืน Version ก่อนหน้า ส่วน Object Lock บังคับการปกป้อง Version ตาม Retention หรือ Legal Hold ที่ตั้งไว้"
      ]
    },
    {
      "questionId": 25,
      "result": "Wrong",
      "topic": "EBS volume is AZ-bound; snapshot can restore a new volume in another AZ",
      "question": "An EBS volume is unavailable with its original AZ, but a recent snapshot exists. Which recovery action is valid within the same Region?",
      "questionTh": "EBS Volume ใช้ไม่ได้พร้อม AZ เดิม แต่มี Snapshot ล่าสุด การกู้คืนใดทำได้ใน Region เดียว",
      "selected": "A. Attach the original AZ-bound volume directly to an instance in another AZ",
      "correct": "B. Create a new EBS volume from the snapshot in an available AZ",
      "rawFlags": [],
      "reviewedCauses": [],
      "diagnosis": "คำตอบไม่ตรง Requirement หลัก ไม่ทราบเหตุผลจริงขณะเลือก",
      "memoryCue": "EBS volume is AZ-bound; snapshot can restore a new volume in another AZ",
      "notes": [
        "EBS Volume ผูกกับ AZ แต่ Snapshot อยู่ระดับ Region จึงสร้าง Volume ใหม่ใน AZ อื่นภายใน Region ได้",
        "❌ A. Attach the original AZ-bound volume directly to an instance in another AZ — Volume ต้องอยู่ AZ เดียวกับ Instance",
        "✅ B. Create a new EBS volume from the snapshot in an available AZ — EBS Volume ผูกกับ AZ แต่ Snapshot อยู่ระดับ Region จึงสร้าง Volume ใหม่ใน AZ อื่นภายใน Region ได้",
        "❌ C. Mount the snapshot as a public S3 object — Snapshot ไม่ใช่ S3 Object สาธารณะของลูกค้า",
        "❌ D. Convert the original volume into an instance store automatically — Instance Store เป็น Local Ephemeral Storage"
      ]
    },
    {
      "questionId": 27,
      "result": "Wrong",
      "topic": "Broad best-practice checks → Trusted Advisor; configuration rules → Config",
      "question": "A security manager wants to find risky configurations through broad AWS best-practice recommendations, not deploy a rule to evaluate compliance continuously. Which tool is the best fit?",
      "questionTh": "Security Manager ต้องการคำแนะนำ Best Practices แบบกว้างเพื่อพบการตั้งค่าเสี่ยง ไม่ใช่ Deploy Rule ประเมิน Compliance ต่อเนื่อง ใช้เครื่องมือใด",
      "selected": "C. AWS Config",
      "correct": "B. AWS Trusted Advisor",
      "rawFlags": [],
      "reviewedCauses": [],
      "diagnosis": "คำตอบไม่ตรง Requirement หลัก ไม่ทราบเหตุผลจริงขณะเลือก",
      "memoryCue": "Broad best-practice checks → Trusted Advisor; configuration rules → Config",
      "notes": [
        "Trusted Advisor ตรวจ Best-practice Checks หลายด้าน ส่วน Config ประเมิน Resource Configuration ตาม Rules และ GuardDuty ตรวจพฤติกรรมภัย",
        "❌ A. Amazon Detective — ช่วยสืบสวนความสัมพันธ์ของเหตุการณ์ security",
        "✅ B. AWS Trusted Advisor — Trusted Advisor ตรวจ Best-practice Checks หลายด้าน ส่วน Config ประเมิน Resource Configuration ตาม Rules และ GuardDuty ตรวจพฤติกรรมภัย",
        "❌ C. AWS Config — ติดตามและประเมิน configuration ของทรัพยากรตามกฎ เช่น ตรวจว่า S3 bucket เป็นไปตาม configuration rules หรือไม่",
        "❌ D. Amazon GuardDuty — ตรวจจับภัยคุกคามจากสัญญาณและกิจกรรมที่น่าสงสัย เช่น ตรวจพบการใช้ credentials ที่น่าสงสัย"
      ]
    },
    {
      "questionId": 30,
      "result": "Wrong",
      "topic": "Well-Architected review identifies risks and improvements, not certification",
      "question": "What is the expected outcome of a Well-Architected workload review?",
      "questionTh": "ผลลัพธ์ที่คาดหวังจากการ Review Workload ด้วย Well-Architected คืออะไร",
      "selected": "B. A binding compliance attestation for the workload",
      "correct": "A. Identified architecture risks and prioritized improvements",
      "rawFlags": [],
      "reviewedCauses": [],
      "diagnosis": "คำตอบไม่ตรง Requirement หลัก ไม่ทราบเหตุผลจริงขณะเลือก",
      "memoryCue": "Well-Architected review identifies risks and improvements, not certification",
      "notes": [
        "การ Review ช่วยให้เข้าใจความเสี่ยงและวางแผนปรับปรุง ไม่ได้เป็น Certificate หรือแก้ Infrastructure ให้เอง",
        "✅ A. Identified architecture risks and prioritized improvements — การ Review ช่วยให้เข้าใจความเสี่ยงและวางแผนปรับปรุง ไม่ได้เป็น Certificate หรือแก้ Infrastructure ให้เอง",
        "❌ B. A binding compliance attestation for the workload — การรับรองต้องผ่านการตรวจตามมาตรฐาน",
        "❌ C. A forecast of exact monthly charges for all future usage — การประมาณราคาใช้เครื่องมือด้าน Cost และมีความไม่แน่นอน",
        "❌ D. An automatically enforced organization-wide access policy — การบังคับสิทธิ์ใช้ IAM/Organizations"
      ]
    },
    {
      "questionId": 33,
      "result": "Wrong",
      "topic": "AWS managed policy maintained by AWS; SCP limits permissions",
      "question": "A company wants to reuse an AWS-provided permissions policy that AWS maintains over time. Which policy type fits?",
      "questionTh": "บริษัทต้องการใช้ Permissions Policy ที่ AWS จัดเตรียมและดูแลต่อเนื่อง ใช้ Policy ชนิดใด",
      "selected": "A. Service control policy",
      "correct": "C. AWS managed policy",
      "rawFlags": [],
      "reviewedCauses": [],
      "diagnosis": "คำตอบไม่ตรง Requirement หลัก ไม่ทราบเหตุผลจริงขณะเลือก",
      "memoryCue": "AWS managed policy maintained by AWS; SCP limits permissions",
      "notes": [
        "AWS managed policy เป็น Policy ที่ AWS ดูแลและนำกลับมาใช้ได้ ส่วน Customer managed policy ลูกค้าต้องดูแลเอง",
        "❌ A. Service control policy — กำหนดขอบเขตสิทธิ์ระดับ Organization",
        "❌ B. Inline policy — ผูกเฉพาะ Identity โดยตรง",
        "✅ C. AWS managed policy — AWS managed policy เป็น Policy ที่ AWS ดูแลและนำกลับมาใช้ได้ ส่วน Customer managed policy ลูกค้าต้องดูแลเอง",
        "❌ D. Customer managed policy — ลูกค้าสร้างและดูแลเอง"
      ]
    },
    {
      "questionId": 34,
      "result": "Wrong",
      "topic": "Cross-account access via AssumeRole and temporary credentials",
      "question": "A developer needs access to a second AWS account for a short troubleshooting session without creating a new long-term IAM user there. Which approach fits?",
      "questionTh": "Developer ต้องเข้าบัญชี AWS อีกบัญชีชั่วคราวโดยไม่สร้าง IAM User ระยะยาวที่ปลายทาง ใช้วิธีใด",
      "selected": "D. Attach a service control policy directly to the developer",
      "correct": "B. Assume a cross-account IAM role",
      "rawFlags": [],
      "reviewedCauses": [],
      "diagnosis": "คำตอบไม่ตรง Requirement หลัก ไม่ทราบเหตุผลจริงขณะเลือก",
      "memoryCue": "Cross-account access via AssumeRole and temporary credentials",
      "notes": [
        "Cross-account IAM Role ให้ Principal ที่ได้รับอนุญาต Assume Role และใช้สิทธิ์ชั่วคราวในบัญชีปลายทาง",
        "❌ A. Copy an existing permanent access key — Credential ระยะยาวและยากต่อการติดตาม",
        "✅ B. Assume a cross-account IAM role — Cross-account IAM Role ให้ Principal ที่ได้รับอนุญาต Assume Role และใช้สิทธิ์ชั่วคราวในบัญชีปลายทาง",
        "❌ C. Share the destination account root password — เสี่ยงและไม่ตรง Least Privilege",
        "❌ D. Attach a service control policy directly to the developer — SCP ไม่ใช่กลไกออก Credential"
      ]
    },
    {
      "questionId": 39,
      "result": "Wrong",
      "topic": "Separate requester and approver → separation of duties",
      "question": "A system requires one operator to request production access and a different operator to approve it. Which principle is demonstrated?",
      "questionTh": "ระบบให้ Operator คนหนึ่งขอสิทธิ์ Production และอีกคนอนุมัติ หลักการใด",
      "selected": "C. Least privilege",
      "correct": "D. Separation of duties",
      "rawFlags": [],
      "reviewedCauses": [],
      "diagnosis": "คำตอบไม่ตรง Requirement หลัก ไม่ทราบเหตุผลจริงขณะเลือก",
      "memoryCue": "Separate requester and approver → separation of duties",
      "notes": [
        "Separation of duties แยกอำนาจขอและอนุมัติ ป้องกันคนเดียวทำรายการสำคัญครบทุกขั้นตอน",
        "❌ A. Zero Trust — หลักไม่เชื่อถือโดยอัตโนมัติและตรวจสอบการเข้าถึงต่อเนื่อง",
        "❌ B. Defense in depth — หลักใช้มาตรการรักษาความปลอดภัยหลายชั้น",
        "❌ C. Least privilege — หลักให้สิทธิ์เท่าที่จำเป็นต่อการทำงาน",
        "✅ D. Separation of duties — Separation of duties แยกอำนาจขอและอนุมัติ ป้องกันคนเดียวทำรายการสำคัญครบทุกขั้นตอน"
      ]
    },
    {
      "questionId": 42,
      "result": "Wrong",
      "topic": "IAM role is assumable and yields temporary credentials; group collects users",
      "question": "Which TWO properties distinguish an IAM role from an IAM user with long-term access keys? (Select TWO.)",
      "questionTh": "สองคุณสมบัติใดแยก IAM Role จาก IAM User ที่มี Access Key ระยะยาว",
      "selected": "C. It provides temporary session credentials, B. It is a collection of IAM users",
      "correct": "D. It can be assumed by an authorized principal, C. It provides temporary session credentials",
      "rawFlags": [],
      "reviewedCauses": [],
      "diagnosis": "คำตอบไม่ตรง Requirement หลัก ไม่ทราบเหตุผลจริงขณะเลือก",
      "memoryCue": "IAM role is assumable and yields temporary credentials; group collects users",
      "notes": [
        "IAM Role เป็น Identity ที่ Principal ที่ได้รับอนุญาต Assume และรับ Temporary Credentials โดยไม่ต้องฝัง Access Key ระยะยาว",
        "❌ A. It automatically grants unrestricted permissions — Permissions ต้องกำหนดผ่าน Policy",
        "❌ B. It is a collection of IAM users — นี่คือ IAM Group",
        "✅ C. It provides temporary session credentials — IAM Role เป็น Identity ที่ Principal ที่ได้รับอนุญาต Assume และรับ Temporary Credentials โดยไม่ต้องฝัง Access Key ระยะยาว",
        "✅ D. It can be assumed by an authorized principal — IAM Role เป็น Identity ที่ Principal ที่ได้รับอนุญาต Assume และรับ Temporary Credentials โดยไม่ต้องฝัง Access Key ระยะยาว",
        "❌ E. It always contains a permanent password — Role ไม่มี Password แบบ User"
      ]
    },
    {
      "questionId": 43,
      "result": "Wrong",
      "topic": "Existing regional infrastructure enables faster geographic deployment; cache is not workload redundancy",
      "question": "Why can a business expand into additional AWS Regions faster than building its own facilities?",
      "questionTh": "เหตุใดธุรกิจจึงขยายไป AWS Regions เพิ่มได้เร็วกว่าเปิด Data Center เอง",
      "selected": "A. Edge caching makes all workloads globally redundant",
      "correct": "D. Existing global infrastructure reduces deployment lead time",
      "rawFlags": [],
      "reviewedCauses": [],
      "diagnosis": "คำตอบไม่ตรง Requirement หลัก ไม่ทราบเหตุผลจริงขณะเลือก",
      "memoryCue": "Existing regional infrastructure enables faster geographic deployment; cache is not workload redundancy",
      "notes": [
        "AWS มีโครงสร้างพื้นฐานในหลาย Regions อยู่แล้ว ลูกค้าจึงไม่ต้องสร้าง Data Center ใหม่เพื่อเริ่ม Deploy",
        "❌ A. Edge caching makes all workloads globally redundant — Cache ไม่เท่ากับ Workload Redundancy",
        "❌ B. Each Region automatically replicates every customer workload — ลูกค้าต้องออกแบบ replication ตามบริการ",
        "❌ C. Consolidated billing removes regional deployment requirements — รวมบิลไม่ได้ทดแทนการ Deploy",
        "✅ D. Existing global infrastructure reduces deployment lead time — AWS มีโครงสร้างพื้นฐานในหลาย Regions อยู่แล้ว ลูกค้าจึงไม่ต้องสร้าง Data Center ใหม่เพื่อเริ่ม Deploy"
      ]
    },
    {
      "questionId": 55,
      "result": "Wrong",
      "topic": "Current lowest technical support tier for new commercial accounts → Business Support+",
      "question": "A new commercial AWS account wants access to engineers around the clock for technical support without a dedicated TAM. Which currently offered support plan meets the requirement at the lowest tier?",
      "questionTh": "AWS Account เชิงพาณิชย์ใหม่ต้องการเข้าถึง Engineer ตลอดวันเพื่อ Technical Support โดยไม่ต้องมี TAM ประจำ เลือกแผนปัจจุบันระดับต่ำสุดใด",
      "selected": "B. Basic Support",
      "correct": "D. Business Support+",
      "rawFlags": [
        "📘 English Unclear"
      ],
      "reviewedCauses": [
        "language"
      ],
      "diagnosis": "คำตอบไม่ตรง Requirement หลัก ไม่ทราบเหตุผลจริงขณะเลือก",
      "memoryCue": "Current lowest technical support tier for new commercial accounts → Business Support+",
      "notes": [
        "Business Support+ เป็นแผนปัจจุบันระดับเริ่มต้นที่มี Technical Support 24/7 สำหรับบัญชีเชิงพาณิชย์ใหม่ ณ พฤศจิกายน 2026; Basic ไม่รวม Technical Case กับ Engineer",
        "❌ A. Enterprise Support — แผนสูงกว่า มี Designated TAM",
        "❌ B. Basic Support — ไม่มี Technical Support Case กับ Engineer",
        "❌ C. Unified Operations — แผนสูงกว่าสำหรับระบบสำคัญ",
        "✅ D. Business Support+ — Business Support+ เป็นแผนปัจจุบันระดับเริ่มต้นที่มี Technical Support 24/7 สำหรับบัญชีเชิงพาณิชย์ใหม่ ณ พฤศจิกายน 2026; Basic ไม่รวม Technical Case กับ Engineer"
      ]
    },
    {
      "questionId": 56,
      "result": "Correct",
      "topic": "CAF Align assesses capability gaps after Envision",
      "question": "An organization has agreed on its cloud business goals and now evaluates gaps in skills, governance and platform readiness. Which CAF phase is it in?",
      "questionTh": "องค์กรตกลงเป้าหมาย Cloud แล้วและกำลังประเมินช่องว่างด้านทักษะ Governance และ Platform อยู่ใน CAF Phase ใด",
      "selected": "A. Align",
      "correct": "A. Align",
      "rawFlags": [
        "🧠 Concept / Recall Gap"
      ],
      "reviewedCauses": [
        "concept"
      ],
      "diagnosis": "ตอบถูกแต่มี Flag สำหรับทบทวน",
      "memoryCue": "CAF Align assesses capability gaps after Envision",
      "notes": [
        "Align เป็นช่วงประเมินความพร้อมและช่องว่างใน Perspectives หลังกำหนดวิสัยทัศน์ ไม่ใช่ช่วงนำ Pilot ขึ้น Production",
        "✅ A. Align — Align เป็นช่วงประเมินความพร้อมและช่องว่างใน Perspectives หลังกำหนดวิสัยทัศน์ ไม่ใช่ช่วงนำ Pilot ขึ้น Production",
        "❌ B. Envision — กำหนดเป้าหมายและโอกาสทางธุรกิจ",
        "❌ C. Scale — ขยาย Pilot ที่สำเร็จให้เกิดผลวงกว้าง",
        "❌ D. Launch — นำ Pilot Initiatives ไปใช้จริง"
      ]
    },
    {
      "questionId": 63,
      "result": "Wrong",
      "topic": "Public NAT enables initiated outbound connections; not unsolicited inbound",
      "question": "Which statement correctly describes a public NAT gateway used by a private IPv4 subnet?",
      "questionTh": "ข้อความใดอธิบาย Public NAT Gateway สำหรับ Private IPv4 Subnet ถูกต้อง",
      "selected": "C. It makes all private instances directly reachable through public IP addresses",
      "correct": "B. It enables outbound internet connections through an internet gateway without unsolicited inbound initiation",
      "rawFlags": [],
      "reviewedCauses": [],
      "diagnosis": "คำตอบไม่ตรง Requirement หลัก ไม่ทราบเหตุผลจริงขณะเลือก",
      "memoryCue": "Public NAT enables initiated outbound connections; not unsolicited inbound",
      "notes": [
        "Public NAT Gateway อยู่ใน Public Subnet และใช้ Internet Gateway เพื่อให้ Private Subnet เริ่ม Outbound Connection โดยไม่เปิด Unsolicited Inbound",
        "❌ A. It replaces subnet route tables for all traffic — ยังต้องตั้ง Routing ไป NAT/IGW",
        "✅ B. It enables outbound internet connections through an internet gateway without unsolicited inbound initiation — Public NAT Gateway อยู่ใน Public Subnet และใช้ Internet Gateway เพื่อให้ Private Subnet เริ่ม Outbound Connection โดยไม่เปิด Unsolicited Inbound",
        "❌ C. It makes all private instances directly reachable through public IP addresses — NAT ไม่ได้เปิด Public Reachability ให้ Instance",
        "❌ D. It provides an encrypted tunnel for individual remote users — Client VPN ทำหน้าที่นี้"
      ]
    }
  ],
  "englishNotes": [
    {
      "questionId": 19,
      "phrase": "Which responsibility is shared in different ways by AWS and its customers under the shared responsibility model?",
      "translation": "หน้าที่ใดเป็น Shared Control ที่ AWS และลูกค้าดำเนินการคนละขอบเขต"
    },
    {
      "questionId": 55,
      "phrase": "A new commercial AWS account wants access to engineers around the clock for technical support without a dedicated TAM. Which currently offered support plan meets the requirement at the lowest tier?",
      "translation": "AWS Account เชิงพาณิชย์ใหม่ต้องการเข้าถึง Engineer ตลอดวันเพื่อ Technical Support โดยไม่ต้องมี TAM ประจำ เลือกแผนปัจจุบันระดับต่ำสุดใด"
    }
  ]
};
window.REVIEW_INSIGHTS.history.push({"setId":"local-set-16","label":"Local Mock Set 16 · 29 Nov 2026","score":51,"total":65,"percent":78,"confidence":0,"language":2,"concept":1,"clue":1});
