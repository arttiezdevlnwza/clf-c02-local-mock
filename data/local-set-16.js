(() => {
  // Original concept-focused questions; no Learning Hub questions imported.
  const rows = [
  [
    "1.1",
    "Which statement correctly distinguishes elasticity from scalability?",
    "ข้อใดอธิบายความต่างระหว่าง Elasticity และ Scalability ได้ถูกต้อง",
    "Elasticity measures recovery from component failures|Scalability measures how quickly a team provisions a test environment|Elasticity adjusts capacity as demand rises and falls|Scalability requires automatic removal of idle resources",
    "2",
    "Elasticity เน้นปรับทรัพยากรขึ้นลงตามความต้องการ ส่วน Scalability คือความสามารถรองรับการเติบโต",
    [
      "การฟื้นตัวเป็นเรื่อง Reliability",
      "ความเร็วในการทดลองและจัดเตรียมเป็น Agility",
      "เน้นเพิ่มและลด Capacity ตาม Demand",
      "Scalability รองรับการขยายได้โดยไม่จำเป็นต้องลดอัตโนมัติ"
    ]
  ],
  [
    "1.1",
    "A startup can discard a failed prototype after a day without owning the servers. Which TWO benefits enable this approach? (Select TWO.)",
    "Startup เลิกใช้ Prototype ที่ล้มเหลวหลังหนึ่งวันโดยไม่ต้องเป็นเจ้าของ Server สองประโยชน์ใดช่วย",
    "Global reach|Agility|Pay-as-you-go|Durability|High availability",
    "1,2",
    "Agility ช่วยทดลองได้รวดเร็ว และ Pay-as-you-go ลดภาระซื้อ Hardware สำหรับงานชั่วคราว ไม่ได้ต้องการความทนทานหรือการกระจายภูมิศาสตร์",
    [
      "",
      "",
      "",
      "",
      ""
    ]
  ],
  [
    "1.1",
    "A service is reachable almost all year but loses access briefly during a failover. Which characteristic is demonstrated most directly?",
    "บริการเข้าถึงได้เกือบตลอดปีแต่หยุดสั้น ๆ ระหว่าง Failover คุณสมบัติใดตรงที่สุด",
    "High availability|Fault tolerance|Durability|Elasticity",
    "0",
    "High availability มุ่งลด Downtime โดยรวม แต่ Fault tolerance เน้นทำงานต่อได้แม้ส่วนประกอบเสียโดยไม่สะดุด",
    [
      "",
      "",
      "",
      ""
    ]
  ],
  [
    "1.1",
    "Why can a business expand into additional AWS Regions faster than building its own facilities?",
    "เหตุใดธุรกิจจึงขยายไป AWS Regions เพิ่มได้เร็วกว่าเปิด Data Center เอง",
    "Consolidated billing removes regional deployment requirements|Existing global infrastructure reduces deployment lead time|Each Region automatically replicates every customer workload|Edge caching makes all workloads globally redundant",
    "1",
    "AWS มีโครงสร้างพื้นฐานในหลาย Regions อยู่แล้ว ลูกค้าจึงไม่ต้องสร้าง Data Center ใหม่เพื่อเริ่ม Deploy",
    [
      "รวมบิลไม่ได้ทดแทนการ Deploy",
      "มี Infrastructure พร้อมใช้งานหลายภูมิภาค",
      "ลูกค้าต้องออกแบบ replication ตามบริการ",
      "Cache ไม่เท่ากับ Workload Redundancy"
    ]
  ],
  [
    "1.2",
    "Which design principle belongs to the Reliability pillar rather than Operational Excellence?",
    "Design Principle ใดอยู่ใน Reliability ไม่ใช่ Operational Excellence",
    "Make frequent, small, reversible changes|Learn from all operational failures|Test recovery procedures|Perform operations as code",
    "2",
    "Reliability เน้นทดสอบ Recovery และฟื้นตัวจาก Failure ส่วนสามช้อยส์อื่นเป็นแนวทาง Operational Excellence",
    [
      "เปลี่ยนระบบทีละน้อยและย้อนกลับได้",
      "เรียนรู้จากความล้มเหลวด้าน Operations",
      "ทดสอบความสามารถในการกู้คืน",
      "ทำ Operations ด้วย Code"
    ]
  ],
  [
    "1.2",
    "A team chooses a managed speech recognition API because building the technology internally would require specialized research. Which performance-efficiency principle applies?",
    "ทีมเลือก Managed Speech Recognition API เพราะสร้างเองต้องใช้ผู้เชี่ยวชาญเฉพาะทาง ตรงหลัก Performance Efficiency ใด",
    "Use serverless architectures|Experiment more often|Go global in minutes|Democratize advanced technologies",
    "3",
    "Democratize advanced technologies ทำให้ทีมใช้เทคโนโลยีขั้นสูงผ่าน Managed Services โดยไม่ต้องมีความเชี่ยวชาญสร้างเทคโนโลยีนั้นเอง",
    [
      "เน้นลดภาระ Server ไม่ใช่ประเด็นการเข้าถึงเทคโนโลยี",
      "เน้นทดลองแนวทางต่าง ๆ ได้บ่อย",
      "เน้น Deploy ไปหลายภูมิภาคอย่างรวดเร็ว",
      "ใช้เทคโนโลยีขั้นสูงที่เข้าถึงได้ผ่านบริการ"
    ]
  ],
  [
    "1.2",
    "Which TWO changes reduce a workload's environmental resource footprint even if its unit prices remain unchanged? (Select TWO.)",
    "สองการเปลี่ยนแปลงใดลดผลกระทบสิ่งแวดล้อมจากทรัพยากรแม้ราคาต่อหน่วยคงเดิม",
    "Buy additional idle standby servers without a reliability need|Delete expired temporary datasets|Increase utilization of existing servers by consolidating workloads|Apply a billing discount to unchanged consumption|Change the payer account",
    "1,2",
    "Sustainability เน้นลด Resource Footprint เช่น ลบข้อมูลที่หมดความจำเป็นและใช้ Server ให้คุ้ม ส่วนส่วนลดราคาไม่ลด Consumption โดยตัวเอง",
    [
      "เพิ่มทรัพยากรโดยไม่มีความต้องการ",
      "ลดปริมาณ Storage ที่ไม่จำเป็น",
      "ลดทรัพยากรที่ต้องจัดเตรียมสำหรับงานเดิม",
      "ลดเงินแต่ไม่ลดการใช้ Resource",
      "เปลี่ยนบัญชีชำระเงินเท่านั้น"
    ]
  ],
  [
    "1.2",
    "What is the expected outcome of a Well-Architected workload review?",
    "ผลลัพธ์ที่คาดหวังจากการ Review Workload ด้วย Well-Architected คืออะไร",
    "A forecast of exact monthly charges for all future usage|Identified architecture risks and prioritized improvements|A binding compliance attestation for the workload|An automatically enforced organization-wide access policy",
    "1",
    "การ Review ช่วยให้เข้าใจความเสี่ยงและวางแผนปรับปรุง ไม่ได้เป็น Certificate หรือแก้ Infrastructure ให้เอง",
    [
      "การประมาณราคาใช้เครื่องมือด้าน Cost และมีความไม่แน่นอน",
      "ระบุความเสี่ยงและลำดับการปรับปรุง",
      "การรับรองต้องผ่านการตรวจตามมาตรฐาน",
      "การบังคับสิทธิ์ใช้ IAM/Organizations"
    ]
  ],
  [
    "1.2",
    "A team improves response time by switching from a disk-based design to memory caching. Which pillar is the primary driver if the stated objective is latency?",
    "ทีมเปลี่ยนจากอ่าน Disk เป็น Memory Cache เพื่อให้ตอบสนองเร็วขึ้น หากเป้าหมายคือ Latency ตรง Pillar ใด",
    "Sustainability|Cost Optimization|Performance Efficiency|Reliability",
    "2",
    "Performance Efficiency เลือกเทคโนโลยีให้ตอบโจทย์ด้านประสิทธิภาพ แม้ผลข้างเคียงอาจช่วยลดต้นทุนหรือพลังงานด้วย",
    [
      "",
      "",
      "",
      ""
    ]
  ],
  [
    "1.3",
    "An organization has agreed on its cloud business goals and now evaluates gaps in skills, governance and platform readiness. Which CAF phase is it in?",
    "องค์กรตกลงเป้าหมาย Cloud แล้วและกำลังประเมินช่องว่างด้านทักษะ Governance และ Platform อยู่ใน CAF Phase ใด",
    "Envision|Launch|Scale|Align",
    "3",
    "Align เป็นช่วงประเมินความพร้อมและช่องว่างใน Perspectives หลังกำหนดวิสัยทัศน์ ไม่ใช่ช่วงนำ Pilot ขึ้น Production",
    [
      "กำหนดเป้าหมายและโอกาสทางธุรกิจ",
      "นำ Pilot Initiatives ไปใช้จริง",
      "ขยาย Pilot ที่สำเร็จให้เกิดผลวงกว้าง",
      "ประเมิน Capability Gaps และจัด Stakeholders ให้พร้อม"
    ]
  ],
  [
    "1.3",
    "How are AWS CAF foundational capabilities related to its perspectives?",
    "Foundational Capabilities ใน AWS CAF มีความสัมพันธ์กับ Perspectives อย่างไร",
    "Capabilities are grouped under perspectives according to organizational focus|Capabilities are the four chronological transformation phases|Perspectives are six technical architecture review scores|Capabilities are the seven application migration strategies",
    "0",
    "CAF ใช้ Perspectives จัดกลุ่มความสามารถพื้นฐานขององค์กร ส่วน Phases ใช้อธิบายการเดินทางเปลี่ยนผ่าน",
    [
      "ความสามารถพื้นฐานจัดกลุ่มตามมุมมององค์กร",
      "ลำดับขั้นคือ Envision Align Launch Scale",
      "หก Pillars เป็นของ Well-Architected",
      "7Rs เป็นกลยุทธ์ Migration ของ Workload"
    ]
  ],
  [
    "1.3",
    "A company moves from an internally hosted CRM to a SaaS CRM subscription with similar business features. Which migration strategy is represented?",
    "บริษัทย้ายจาก CRM ที่ดูแลเองไปสมัคร SaaS CRM ที่มีฟังก์ชันใกล้เคียง เป็นกลยุทธ์ใด",
    "Relocate|Repurchase|Replatform|Refactor",
    "1",
    "Repurchase คือเปลี่ยนผลิตภัณฑ์ไปใช้ทางเลือกใหม่ เช่น SaaS ไม่ใช่เพียงปรับ Platform ของแอปเดิม",
    [
      "",
      "",
      "",
      ""
    ]
  ],
  [
    "1.3",
    "Which TWO activities are characteristic of the Launch and Scale phases of AWS CAF, respectively? (Select TWO.)",
    "สองกิจกรรมใดตรงกับ Launch และ Scale ของ AWS CAF ตามลำดับ",
    "Expand successful pilots to broader adoption|Identify initial capability gaps across perspectives|Define the initial target business outcomes|Prioritize initial transformation opportunities before alignment|Deliver initial production pilots",
    "4,0",
    "Launch เน้น Production Pilots ที่สร้างคุณค่า ส่วน Scale ขยายผลให้เกิดและรักษาประโยชน์ในวงกว้าง",
    [
      "Scale ขยายผลที่พิสูจน์แล้ว",
      "Align ประเมินช่องว่าง",
      "Envision กำหนดเป้าหมาย",
      "Envision เลือกโอกาสก่อนประเมินความพร้อม",
      "Launch ทดลองใช้งานจริงและแสดงคุณค่า"
    ]
  ],
  [
    "1.4",
    "Which cost is typically an indirect operational cost of owning a data center rather than an upfront server acquisition cost?",
    "ต้นทุนใดเป็นต้นทุนดำเนินงานทางอ้อมของ Data Center มากกว่าราคาซื้อ Server ล่วงหน้า",
    "Initial server purchase|Initial storage array purchase|Initial network switch purchase|Facility cooling electricity",
    "3",
    "ค่าไฟ Cooling เป็นค่าใช้จ่ายต่อเนื่องของ Data Center ซึ่งต้องรวมใน TCO ไม่ใช่ราคาซื้อ Hardware เริ่มต้น",
    [
      "ลงทุนซื้อสินทรัพย์",
      "ลงทุนซื้อ Storage Hardware",
      "ลงทุนซื้อ Network Hardware",
      "ค่าไฟระบบทำความเย็นเป็นต้นทุนดำเนินงาน"
    ]
  ],
  [
    "1.4",
    "Why can replacing routine server maintenance with managed services create business value even when the cloud bill is unchanged?",
    "เหตุใดการใช้ Managed Services แทนดูแล Server ประจำจึงสร้างคุณค่าได้แม้บิล Cloud ไม่เปลี่ยน",
    "Staff time can shift from undifferentiated work to product development|Every managed service guarantees lower unit costs|The provider assumes all application development responsibilities|All future infrastructure demand becomes fixed",
    "0",
    "คุณค่าทางเศรษฐศาสตร์รวม Opportunity Cost ของเวลาบุคลากร ไม่ได้วัดจากบิล AWS อย่างเดียว",
    [
      "ลดภาระงานพื้นฐานและนำเวลาไปสร้างคุณค่า",
      "ไม่ได้รับประกันราคาต่อหน่วยต่ำกว่า",
      "ลูกค้ายังดูแล Application",
      "Demand ยังเปลี่ยนแปลงได้"
    ]
  ],
  [
    "1.4",
    "A company pays a software fee per active user and a fixed building lease. Which TWO classifications are accurate? (Select TWO.)",
    "บริษัทจ่าย Software ตามจำนวนผู้ใช้จริงและค่าเช่าอาคารคงที่ การจัดประเภทใดถูกสองข้อ",
    "Per-user fees are always capital expenditure|A flat lease is variable because usage changes|Both expenses are economies of scale|Per-user fees are variable expenses|A flat building lease is a fixed expense",
    "3,4",
    "Fixed/Variable แยกจากพฤติกรรมต้นทุนตามปริมาณใช้งาน ส่วน CapEx/OpEx เป็นอีกมิติการจำแนกค่าใช้จ่าย",
    [
      "ไม่ใช่การซื้อสินทรัพย์โดยอัตโนมัติ",
      "ยอดค่าเช่าไม่เปลี่ยนตาม Usage",
      "Economies of scale คือผลด้านต้นทุนต่อหน่วยเมื่อขนาดเพิ่ม",
      "ค่าใช้จ่ายแปรตามจำนวนผู้ใช้",
      "ค่าเช่าคงที่ตามสัญญา"
    ]
  ],
  [
    "2.1",
    "Which statement describes the responsibility change when a customer moves a self-managed EC2 database to Amazon RDS?",
    "เมื่อย้าย Database ที่ดูแลเองบน EC2 ไป RDS ความรับผิดชอบเปลี่ยนอย่างไร",
    "The customer continues patching the RDS host OS|The customer becomes responsible for the physical database server|AWS takes over underlying OS maintenance while the customer manages data access|AWS takes over all database user authorization",
    "2",
    "RDS เป็น Managed Database ที่ AWS ดูแล Infrastructure และ OS ส่วนลูกค้ายังรับผิดชอบข้อมูล การตั้งค่าและสิทธิ์",
    [
      "AWS ดูแล Host OS ของ RDS",
      "Physical Infrastructure เป็นหน้าที่ AWS",
      "RDS ลดภาระ OS แต่ลูกค้าคุมข้อมูลและสิทธิ์",
      "สิทธิ์ Database ยังเป็นหน้าที่ลูกค้า"
    ]
  ],
  [
    "2.1",
    "Which TWO controls remain the customer's responsibility when storing sensitive files in S3? (Select TWO.)",
    "เมื่อเก็บไฟล์อ่อนไหวใน S3 สอง Control ใดเป็นความรับผิดชอบลูกค้า",
    "Classifying stored data according to business policy|Replacing failed storage hardware|Patching the S3 service's underlying host OS|Maintaining physical data-center access controls|Choosing which identities can read objects",
    "4,0",
    "ลูกค้าต้องจัดการข้อมูลและการอนุญาตเข้าถึง ส่วน AWS ดูแล Infrastructure ที่ให้บริการ S3",
    [
      "ลูกค้าจำแนกข้อมูลของตน",
      "AWS ดูแล Hardware",
      "AWS ดูแล OS ของบริการ",
      "AWS รับผิดชอบ Physical Security",
      "ลูกค้ากำหนดสิทธิ์เข้าถึง"
    ]
  ],
  [
    "2.1",
    "An EC2 vulnerability is in a third-party library packaged by the customer. What is the correct responsibility statement?",
    "ช่องโหว่บน EC2 อยู่ใน Library ที่ลูกค้า Package เอง ข้อใดระบุความรับผิดชอบถูก",
    "The customer must remediate the library even if an AWS scanner reports it|AWS must patch the application because it owns the hypervisor|AWS Support automatically applies every recommended library update|The customer must patch the AWS hypervisor instead of the library",
    "0",
    "ลูกค้ารับผิดชอบซอฟต์แวร์ที่ตนติดตั้ง รวมถึง Library CVE แม้ได้รับ Finding จาก Inspector",
    [
      "เครื่องมือสแกนไม่ได้เปลี่ยนเจ้าของ Code",
      "Hypervisor ไม่ใช่ Application",
      "Support ให้ความช่วยเหลือไม่รับหน้าที่แก้ทุก Library",
      "Hypervisor เป็นหน้าที่ AWS"
    ]
  ],
  [
    "2.1",
    "Which responsibility is shared in different ways by AWS and its customers under the shared responsibility model?",
    "หน้าที่ใดเป็น Shared Control ที่ AWS และลูกค้าดำเนินการคนละขอบเขต",
    "AWS-owned network hardware replacement|Patch management|Physical data-center perimeter security|Customer application business logic",
    "1",
    "Patch management เป็น Shared Control เพราะแต่ละฝ่าย Patch ใน Layer ที่รับผิดชอบ โดยขอบเขตขึ้นกับบริการ",
    [
      "AWS รับผิดชอบ Hardware",
      "AWS patch infrastructure ลูกค้า patch ระบบที่ตนควบคุม",
      "AWS รับผิดชอบสถานที่จริง",
      "ลูกค้ารับผิดชอบ Logic ของแอป"
    ]
  ],
  [
    "2.2",
    "A team can see CreateBucket in CloudTrail Event History but cannot find records of individual S3 object downloads. What explains the difference?",
    "ทีมเห็น CreateBucket ใน CloudTrail Event History แต่ไม่เห็นการดาวน์โหลด S3 Object แต่ละไฟล์ เพราะอะไร",
    "Event History contains only CloudWatch application logs|AWS Config must be enabled to turn object reads into management events|Object reads are data events and require appropriate data-event logging|Object reads are management events stored only in another Region",
    "2",
    "CloudTrail Event History แสดง Management Events ส่วน S3 Object Operations เป็น Data Events ซึ่งต้องเปิด Logging ที่เกี่ยวข้อง",
    [
      "Event History แสดง Management Events ของ CloudTrail",
      "Config ไม่เปลี่ยนชนิด CloudTrail Event",
      "GetObject เป็น Data Event ที่ต้องตั้งค่า",
      "GetObject ไม่ใช่ Management Event"
    ]
  ],
  [
    "2.2",
    "Which TWO statements about encryption are correct? (Select TWO.)",
    "สองข้อความใดเกี่ยวกับ Encryption ถูกต้อง",
    "Encryption at rest guarantees application-level compliance|TLS protects data moving between endpoints|Storage encryption protects data at rest|TLS automatically encrypts every stored backup|KMS encryption removes the need for authorization",
    "1,2",
    "Encryption in transit ปกป้องข้อมูลระหว่างส่ง ส่วน Encryption at rest ปกป้องข้อมูลที่จัดเก็บ ทั้งสองไม่ทดแทน Authorization",
    [
      "Compliance ยังต้องมี Control อื่น",
      "TLS ปกป้องข้อมูลขณะส่ง",
      "เข้ารหัสข้อมูลที่เก็บบน Storage",
      "TLS ไม่ใช่กลไก At Rest",
      "ยังต้องใช้ Access Control"
    ]
  ],
  [
    "2.2",
    "A team wants a history of resource configurations and evidence of which API caller changed them. Which TWO services are complementary? (Select TWO.)",
    "ทีมต้องการประวัติ Configuration ของ Resource และหลักฐานว่า API Caller ใดเปลี่ยนแปลง สองบริการใดทำงานเสริมกัน",
    "AWS CloudTrail|Amazon Inspector|AWS Artifact|AWS Shield|AWS Config",
    "4,0",
    "Config บันทึก Configuration History ส่วน CloudTrail ระบุ API Activity และผู้เรียก ทั้งสองตอบคนละมิติของ Audit",
    [
      "",
      "",
      "",
      "",
      ""
    ]
  ],
  [
    "2.2",
    "What does a noncompliant AWS Config rule evaluation establish?",
    "เมื่อ AWS Config ประเมิน Rule ว่า Noncompliant หมายความว่าอะไร",
    "The resource is necessarily being actively attacked|The evaluated configuration failed a rule and may need remediation|The underlying software necessarily contains a CVE|The resource has already been automatically repaired",
    "1",
    "Config ประเมิน Configuration เทียบ Rule การพบ Noncompliant ไม่ได้หมายความว่ามีการแก้ไขหรือเกิด Incident แล้ว",
    [
      "Config Violation ไม่ได้พิสูจน์การโจมตี",
      "พบการตั้งค่าไม่ตรง Rule ต้องพิจารณาแก้ไข",
      "CVE เป็นอีกประเภทการตรวจ",
      "ต้องตั้ง Remediation แยกจึงจะซ่อมอัตโนมัติ"
    ]
  ],
  [
    "2.2",
    "An investigator has an existing GuardDuty finding and needs to explore relationships among associated identities, network addresses and activities. What is the next appropriate service?",
    "ผู้สืบสวนมี GuardDuty Finding แล้ว ต้องสำรวจความสัมพันธ์ Identity ที่อยู่ Network และกิจกรรม ใช้บริการใด",
    "Amazon Inspector|Amazon Macie|Amazon Detective|AWS Security Hub",
    "2",
    "Detective ช่วยสืบสวนความสัมพันธ์และบริบทของ Finding ส่วน Security Hub รวม Findings, Inspector ตรวจ CVE และ Macie ค้น Sensitive Data",
    [
      "",
      "",
      "",
      ""
    ]
  ],
  [
    "2.2",
    "A regulated customer chooses an AWS service listed as eligible for its compliance program. Which statement remains true?",
    "ลูกค้าที่มีข้อกำกับเลือก AWS Service ที่อยู่ในขอบเขต Compliance แล้ว ข้อใดยังจริง",
    "The service's eligibility certifies every customer application|The customer's region choice can be ignored|The provider's audit report replaces all access controls|The customer must still verify its own controls and applicable agreements",
    "3",
    "AWS Compliance Eligibility เป็นส่วนหนึ่งของการประเมินเท่านั้น ลูกค้ายังต้องจัดการ Control และเงื่อนไขที่ใช้กับตนเอง",
    [
      "Eligibility ไม่ได้รับรองแอปลูกค้า",
      "Region อาจเกี่ยวข้องกับกฎหมายและขอบเขต",
      "รายงานไม่ทดแทนการควบคุมสิทธิ์",
      "ต้องตรวจข้อตกลงและ Control ของ Workload"
    ]
  ],
  [
    "2.3",
    "What happens when an identity policy grants an action but an applicable service control policy explicitly denies it?",
    "Identity Policy อนุญาต Action แต่ SCP ที่ใช้กับบัญชีปฏิเสธชัดเจน ผลเป็นอย่างไร",
    "The action is denied|The identity policy overrides the organization policy|The SCP grants a replacement permission|The action is allowed if the principal is a normal member-account administrator",
    "0",
    "Explicit Deny มีผลเหนือ Allow; SCP จำกัดสิทธิ์สูงสุดของ Principals ที่อยู่ในขอบเขต ไม่ใช่ Policy ที่มอบสิทธิ์เอง",
    [
      "Explicit Deny มีผลเหนือ Allow",
      "Identity Allow ไม่ลบ Explicit Deny",
      "SCP จำกัดขอบเขต ไม่ Grant สิทธิ์",
      "Administrator ใน Member Account ยังอยู่ใต้ SCP"
    ]
  ],
  [
    "2.3",
    "Which TWO properties distinguish an IAM role from an IAM user with long-term access keys? (Select TWO.)",
    "สองคุณสมบัติใดแยก IAM Role จาก IAM User ที่มี Access Key ระยะยาว",
    "It provides temporary session credentials|It always contains a permanent password|It is a collection of IAM users|It automatically grants unrestricted permissions|It can be assumed by an authorized principal",
    "4,0",
    "IAM Role เป็น Identity ที่ Principal ที่ได้รับอนุญาต Assume และรับ Temporary Credentials โดยไม่ต้องฝัง Access Key ระยะยาว",
    [
      "Role Session ใช้ Credential อายุจำกัด",
      "Role ไม่มี Password แบบ User",
      "นี่คือ IAM Group",
      "Permissions ต้องกำหนดผ่าน Policy",
      "Role ใช้ผ่านการ Assume ตาม Trust Policy"
    ]
  ],
  [
    "2.3",
    "A company wants to reuse an AWS-provided permissions policy that AWS maintains over time. Which policy type fits?",
    "บริษัทต้องการใช้ Permissions Policy ที่ AWS จัดเตรียมและดูแลต่อเนื่อง ใช้ Policy ชนิดใด",
    "Inline policy|Service control policy|AWS managed policy|Customer managed policy",
    "2",
    "AWS managed policy เป็น Policy ที่ AWS ดูแลและนำกลับมาใช้ได้ ส่วน Customer managed policy ลูกค้าต้องดูแลเอง",
    [
      "ผูกเฉพาะ Identity โดยตรง",
      "กำหนดขอบเขตสิทธิ์ระดับ Organization",
      "AWS สร้างและดูแล Policy",
      "ลูกค้าสร้างและดูแลเอง"
    ]
  ],
  [
    "2.3",
    "A developer needs access to a second AWS account for a short troubleshooting session without creating a new long-term IAM user there. Which approach fits?",
    "Developer ต้องเข้าบัญชี AWS อีกบัญชีชั่วคราวโดยไม่สร้าง IAM User ระยะยาวที่ปลายทาง ใช้วิธีใด",
    "Share the destination account root password|Copy an existing permanent access key|Attach a service control policy directly to the developer|Assume a cross-account IAM role",
    "3",
    "Cross-account IAM Role ให้ Principal ที่ได้รับอนุญาต Assume Role และใช้สิทธิ์ชั่วคราวในบัญชีปลายทาง",
    [
      "เสี่ยงและไม่ตรง Least Privilege",
      "Credential ระยะยาวและยากต่อการติดตาม",
      "SCP ไม่ใช่กลไกออก Credential",
      "รับ Temporary Credentials ตาม Trust และ Permissions"
    ]
  ],
  [
    "2.3",
    "A system requires one operator to request production access and a different operator to approve it. Which principle is demonstrated?",
    "ระบบให้ Operator คนหนึ่งขอสิทธิ์ Production และอีกคนอนุมัติ หลักการใด",
    "Separation of duties|Least privilege|Defense in depth|Zero Trust",
    "0",
    "Separation of duties แยกอำนาจขอและอนุมัติ ป้องกันคนเดียวทำรายการสำคัญครบทุกขั้นตอน",
    [
      "",
      "",
      "",
      ""
    ]
  ],
  [
    "2.4",
    "Which security service pairing correctly identifies a detection control and a web-request prevention control?",
    "คู่บริการใดตรงกับการตรวจจับภัยและการป้องกัน Web Request ตามลำดับ",
    "Security Hub and Detective|GuardDuty and WAF|WAF and GuardDuty|Inspector and Macie",
    "1",
    "GuardDuty วิเคราะห์สัญญาณภัยคุกคาม ส่วน WAF กรองและบล็อก HTTP Requests ตาม Rules",
    [
      "รวม Findings และสืบสวน",
      "ตรวจภัยและกรอง HTTP Requests",
      "กลับหน้าที่ Detection/Prevention",
      "ตรวจช่องโหว่และค้นข้อมูลอ่อนไหว"
    ]
  ],
  [
    "2.4",
    "A team wants the same web ACL rules applied across several member accounts rather than configuring each independently. Which service adds the centralized policy layer?",
    "ทีมต้องการใช้ Web ACL Rules เดียวกันข้าม Member Accounts โดยไม่ตั้งทีละบัญชี บริการใดเพิ่มการจัดการส่วนกลาง",
    "AWS Shield|AWS Config|AWS Firewall Manager|AWS WAF",
    "2",
    "Firewall Manager ใช้จัดการ Security Policies ข้าม Accounts โดย WAF เป็นบริการที่บังคับ Web ACL Rules กับทรัพยากรที่รองรับ",
    [
      "",
      "",
      "",
      ""
    ]
  ],
  [
    "2.4",
    "Which TWO statements distinguish Shield Standard from WAF? (Select TWO.)",
    "สองข้อความใดแยก Shield Standard จาก WAF ได้ถูกต้อง",
    "WAF automatically scans EC2 software packages for CVEs|Shield Standard replaces all application-layer filtering rules|Shield Standard provides baseline DDoS protection at no additional charge|WAF can match HTTP request characteristics|Shield Standard is a configurable HTTP SQL injection rule set",
    "2,3",
    "Shield Standard ป้องกัน DDoS พื้นฐาน ส่วน WAF ใช้ Web ACL Rules กรอง HTTP Requests ตามลักษณะการโจมตี",
    [
      "Inspector ตรวจ CVE",
      "ยังต้องพิจารณา WAF สำหรับ HTTP Filtering",
      "การป้องกัน DDoS พื้นฐานรวมให้ลูกค้า",
      "กรอง HTTP Header URI และรูปแบบ Request",
      "SQL Injection Rules เป็นงาน WAF"
    ]
  ],
  [
    "2.4",
    "A security manager wants to find risky configurations through broad AWS best-practice recommendations, not deploy a rule to evaluate compliance continuously. Which tool is the best fit?",
    "Security Manager ต้องการคำแนะนำ Best Practices แบบกว้างเพื่อพบการตั้งค่าเสี่ยง ไม่ใช่ Deploy Rule ประเมิน Compliance ต่อเนื่อง ใช้เครื่องมือใด",
    "AWS Trusted Advisor|AWS Config|Amazon GuardDuty|Amazon Detective",
    "0",
    "Trusted Advisor ตรวจ Best-practice Checks หลายด้าน ส่วน Config ประเมิน Resource Configuration ตาม Rules และ GuardDuty ตรวจพฤติกรรมภัย",
    [
      "",
      "",
      "",
      ""
    ]
  ],
  [
    "3.1",
    "Which TWO statements correctly describe infrastructure as code? (Select TWO.)",
    "สองข้อความใดอธิบาย Infrastructure as Code ถูกต้อง",
    "It is only a graphical method for manual provisioning|It guarantees zero operational failures|It replaces the need for IAM permissions|Resource definitions can be version-controlled|A template can deploy repeatable environments",
    "3,4",
    "IaC ทำให้ Infrastructure เป็น Code ที่ติดตาม Version และทำซ้ำได้ เช่น CloudFormation Template แต่ยังต้องมี Permissions และการออกแบบที่เหมาะสม",
    [
      "IaC ใช้ Code ไม่ใช่คลิก GUI เท่านั้น",
      "ไม่ได้รับประกันว่าจะไม่เกิด Failure",
      "ยังต้องมีสิทธิ์ Provision Resource",
      "เก็บ Template หรือ Code และติดตาม Version ได้",
      "ใช้ Template สร้าง Environment ซ้ำได้"
    ]
  ],
  [
    "3.1",
    "A support engineer occasionally needs to run AWS CLI commands from an internet-connected browser without installing local tools. Which service is designed for that interface?",
    "Support Engineer ต้องใช้ AWS CLI เป็นครั้งคราวผ่าน Browser โดยไม่ลงเครื่องมือในเครื่อง บริการใด",
    "AWS CDK|AWS Systems Manager|AWS CloudShell|AWS Management Console",
    "2",
    "CloudShell เป็น Browser-based Shell ที่มี AWS CLI พร้อม ส่วน Console เป็น GUI, CDK นิยาม Infrastructure และ Systems Manager ดูแล Operations",
    [
      "",
      "",
      "",
      ""
    ]
  ],
  [
    "3.2",
    "Which statement about AWS Regions and Availability Zones is accurate?",
    "ข้อความใดเกี่ยวกับ Regions และ Availability Zones ถูกต้อง",
    "An Availability Zone contains several independent Regions|All Regions share a single failure boundary|Edge locations replace Availability Zones for general compute|A Region contains multiple isolated Availability Zones",
    "3",
    "Region เป็นพื้นที่ภูมิศาสตร์ที่มีหลาย AZ ซึ่งมี Infrastructure แยกกันเพื่อช่วยออกแบบ High Availability",
    [
      "กลับลำดับโครงสร้าง",
      "Region แยกภูมิศาสตร์และ Failure Domains",
      "Edge เน้นบริการใกล้ผู้ใช้ ไม่แทน AZ สำหรับ Compute ทั่วไป",
      "Region ประกอบด้วย AZ ที่แยกความเสี่ยง"
    ]
  ],
  [
    "3.2",
    "A workload must recover even if an entire AWS Region becomes unavailable. Which deployment choice addresses that failure scope?",
    "Workload ต้องกู้คืนได้แม้ AWS Region ทั้งหมดใช้ไม่ได้ Deployment ใดตอบขอบเขต Failure",
    "Multi-Region deployment|Multi-AZ deployment|Edge location|AWS Outposts",
    "0",
    "Multi-Region วางแผน Recovery ใน Region อื่น ส่วน Multi-AZ ลดความเสี่ยงระดับ AZ ภายใน Region เดียว",
    [
      "",
      "",
      "",
      ""
    ]
  ],
  [
    "3.3",
    "Which statement explains why typical containers have less operating-system overhead than virtual machines on the same host?",
    "ข้อความใดอธิบายว่าเหตุใด Container ทั่วไปมี OS Overhead น้อยกว่า VM บน Host เดียวกัน",
    "Virtual machines cannot use hardware virtualization|Containers share the host kernel rather than each booting a full guest OS|Each container boots a separate guest OS while VMs share one|Containers require a dedicated physical host for each process",
    "1",
    "Container โดยทั่วไปแชร์ Host OS Kernel และแยก Application Dependencies จึงไม่ต้องรัน Guest OS เต็มชุดสำหรับแต่ละ Container",
    [
      "VM ใช้ Hypervisor และ Hardware Virtualization ได้",
      "แชร์ Kernel และแยก Process/Libraries",
      "กลับความสัมพันธ์ทั่วไป",
      "Container รันร่วมกันได้"
    ]
  ],
  [
    "3.3",
    "Which TWO statements correctly distinguish container orchestration from serverless container compute? (Select TWO.)",
    "สองข้อความใดแยก Container Orchestration จาก Serverless Container Compute ถูกต้อง",
    "ECR schedules running container replicas|EKS is a container image repository|Fargate is a replacement for all ECS and EKS orchestration|ECS manages container task placement and service orchestration|Fargate provides compute without customer-managed worker servers",
    "3,4",
    "ECS/EKS จัด Orchestration ส่วน Fargate เป็น Compute Option ที่ลดการดูแล Worker Servers และ ECR เก็บ Images",
    [
      "ECR เป็น Image Registry",
      "EKS จัด Kubernetes",
      "Fargate ใช้ร่วมกับ Orchestrator",
      "ECS จัด Tasks และ Services",
      "Fargate จัด Compute Host ให้"
    ]
  ],
  [
    "3.3",
    "A web application routes requests for different URL paths to separate target groups. Which feature distinguishes the required load balancer?",
    "เว็บต้อง Route Requests ตาม URL Path ไปคนละ Target Group คุณสมบัติใดแยก Load Balancer ที่ต้องใช้",
    "Network Load Balancer TCP flow routing|Gateway Load Balancer appliance traffic distribution|EC2 Auto Scaling capacity management|Application Load Balancer HTTP routing",
    "3",
    "ALB รองรับ HTTP/HTTPS Routing ตาม Host หรือ Path ส่วน NLB เน้น TCP/UDP/TLS Connections",
    [
      "NLB เน้น Layer 4 ไม่อ่าน URL Path",
      "GWLB ใช้กับ Network Virtual Appliances",
      "ปรับจำนวน Instances ไม่ Route Requests",
      "ALB ประมวลผล HTTP Layer 7 และ Path Rules"
    ]
  ],
  [
    "3.3",
    "A media processing workload needs GPU acceleration for rendering rather than additional general-purpose memory. Which EC2 category should be considered?",
    "Workload ประมวลผลสื่อต้องใช้ GPU เร่ง Render ไม่ใช่เพิ่ม Memory ทั่วไป ควรเลือก EC2 Category ใด",
    "Accelerated computing|Memory optimized|Compute optimized|Storage optimized",
    "0",
    "Accelerated computing Instances ใช้ GPU หรือ Accelerator เพื่อเร่งงานเฉพาะทาง เช่น Rendering หรือ ML",
    [
      "ใช้ Hardware Accelerators เช่น GPU",
      "เน้น RAM",
      "เน้น CPU ต่อ Memory",
      "เน้น Local Storage I/O"
    ]
  ],
  [
    "3.4",
    "What is the primary purpose of a read replica compared with a traditional RDS Multi-AZ standby?",
    "Read Replica มีจุดประสงค์หลักต่างจาก RDS Multi-AZ Standby แบบดั้งเดิมอย่างไร",
    "Both are primarily long-term archival backups|A read replica can offload read queries; a traditional standby supports failover|A read replica is only a synchronous failover standby|A traditional standby is primarily a read-scaling endpoint",
    "1",
    "Read Replica ใช้เพิ่ม Read Capacity ส่วน Traditional RDS Multi-AZ DB Instance Standby ใช้ Failover; ไม่เหมารวม Multi-AZ DB Cluster ที่รองรับ Read",
    [
      "ทั้งสองเป็นกลไก Replication ไม่ใช่ Archive",
      "แยก Read Scaling กับ Availability",
      "Read Replica โดยทั่วไปใช้ Asynchronous Replication",
      "Standby ของ Multi-AZ DB Instance ไม่ให้บริการ Read Queries"
    ]
  ],
  [
    "3.4",
    "Which TWO statements distinguish DynamoDB from ElastiCache? (Select TWO.)",
    "สองข้อความใดแยก DynamoDB จาก ElastiCache ถูกต้อง",
    "DynamoDB is a managed persistent NoSQL database|ElastiCache provides an in-memory data store for caching|DynamoDB is only a temporary cache for RDS|ElastiCache is a managed relational SQL engine|Both require customers to patch the underlying database hosts",
    "0,1",
    "DynamoDB เป็น Persistent NoSQL Database ส่วน ElastiCache เป็น Managed In-memory Data Store ที่นิยมใช้เป็น Cache",
    [
      "เก็บข้อมูล Key-value/Document แบบ Persistent",
      "เน้นเข้าถึงข้อมูลใน Memory เพื่อลด Latency",
      "DynamoDB เป็น Database หลักได้",
      "ไม่ใช่ Relational Engine",
      "เป็น Managed Services"
    ]
  ],
  [
    "3.4",
    "A team wants to change the database engine during migration. Which statement correctly separates schema conversion from ongoing data replication?",
    "ทีมต้องเปลี่ยน Database Engine ระหว่าง Migration ข้อใดแยก Schema Conversion กับ Data Replication ถูกต้อง",
    "Schema conversion is only a network connectivity service|Data replication automatically rewrites all incompatible application SQL|DMS is primarily a database query cache|Schema conversion adapts database structures; DMS can replicate records",
    "3",
    "Schema Conversion ปรับ Database Objects ให้รองรับ Engine ปลายทาง ขณะที่ DMS ย้ายหรือ Replicate Records ไม่ได้รับประกันแปลง Application SQL ทุกจุด",
    [
      "ไม่ใช่บริการ Network",
      "ต้องประเมิน Compatibility ของ Application เพิ่ม",
      "DMS เน้น Database Migration",
      "SCT หรือ DMS Schema Conversion ปรับโครงสร้าง ส่วน DMS ย้าย Data"
    ]
  ],
  [
    "3.5",
    "Which TWO statements about VPC traffic controls are correct? (Select TWO.)",
    "สองข้อความใดเกี่ยวกับ Traffic Controls ใน VPC ถูกต้อง",
    "Both are primarily HTTP URL filtering services|Security groups are stateful|Network ACLs apply at subnet boundaries and are stateless|Network ACLs are attached only to individual EC2 ENIs|Security groups support explicit deny rules",
    "1,2",
    "Security Group ควบคุมระดับ Network Interface แบบ Stateful ส่วน Network ACL ควบคุมระดับ Subnet แบบ Stateless และรองรับ Allow/Deny",
    [
      "HTTP Filtering เป็น WAF",
      "Response Traffic ของ Connection ที่อนุญาตผ่านได้ตาม State",
      "ต้องพิจารณา Inbound/Outbound แยกกัน",
      "NACL ผูก Subnet",
      "Security Group ใช้ Allow Rules"
    ]
  ],
  [
    "3.5",
    "A SaaS provider exposes one private service to consumers in other VPCs without requiring full network-to-network routing. Which connectivity mechanism fits?",
    "ผู้ให้บริการ SaaS เปิด Private Service หนึ่งตัวให้ VPC อื่นใช้โดยไม่ต้องเชื่อม Route ทั้ง Network ควรใช้อะไร",
    "AWS Direct Connect|AWS PrivateLink|AWS Transit Gateway|AWS Site-to-Site VPN",
    "1",
    "PrivateLink ให้ Consumer เข้าถึง Service ที่เปิดผ่าน Endpoint ไม่ต้องเชื่อม Network ทั้งสองฝั่งเหมือน Network-to-network Connectivity",
    [
      "",
      "",
      "",
      ""
    ]
  ],
  [
    "3.5",
    "Which statement correctly describes a public NAT gateway used by a private IPv4 subnet?",
    "ข้อความใดอธิบาย Public NAT Gateway สำหรับ Private IPv4 Subnet ถูกต้อง",
    "It provides an encrypted tunnel for individual remote users|It replaces subnet route tables for all traffic|It enables outbound internet connections through an internet gateway without unsolicited inbound initiation|It makes all private instances directly reachable through public IP addresses",
    "2",
    "Public NAT Gateway อยู่ใน Public Subnet และใช้ Internet Gateway เพื่อให้ Private Subnet เริ่ม Outbound Connection โดยไม่เปิด Unsolicited Inbound",
    [
      "Client VPN ทำหน้าที่นี้",
      "ยังต้องตั้ง Routing ไป NAT/IGW",
      "ให้ Private Workload เริ่ม Connection ออก Internet โดยมี Route ถูกต้อง",
      "NAT ไม่ได้เปิด Public Reachability ให้ Instance"
    ]
  ],
  [
    "3.6",
    "An EBS volume is unavailable with its original AZ, but a recent snapshot exists. Which recovery action is valid within the same Region?",
    "EBS Volume ใช้ไม่ได้พร้อม AZ เดิม แต่มี Snapshot ล่าสุด การกู้คืนใดทำได้ใน Region เดียว",
    "Attach the original AZ-bound volume directly to an instance in another AZ|Mount the snapshot as a public S3 object|Convert the original volume into an instance store automatically|Create a new EBS volume from the snapshot in an available AZ",
    "3",
    "EBS Volume ผูกกับ AZ แต่ Snapshot อยู่ระดับ Region จึงสร้าง Volume ใหม่ใน AZ อื่นภายใน Region ได้",
    [
      "Volume ต้องอยู่ AZ เดียวกับ Instance",
      "Snapshot ไม่ใช่ S3 Object สาธารณะของลูกค้า",
      "Instance Store เป็น Local Ephemeral Storage",
      "Snapshot สร้าง Volume ใน AZ อื่นได้"
    ]
  ],
  [
    "3.6",
    "Which TWO S3 mechanisms address different goals of retaining previous object versions and preventing deletion of protected versions? (Select TWO.)",
    "สองกลไก S3 ใดช่วยเก็บ Version ก่อนหน้าและป้องกันลบ Version ที่ได้รับการปกป้องตามลำดับ",
    "S3 Transfer Acceleration|S3 Lifecycle transition|S3 Cross-Region Replication alone|S3 Versioning|S3 Object Lock",
    "3,4",
    "Versioning ช่วยกู้คืน Version ก่อนหน้า ส่วน Object Lock บังคับการปกป้อง Version ตาม Retention หรือ Legal Hold ที่ตั้งไว้",
    [
      "เร่ง Transfer",
      "เปลี่ยน Storage Class ตามกฎ",
      "ทำสำเนาข้าม Region ไม่ใช่ Retention Lock โดยตัวเอง",
      "เก็บหลาย Object Versions",
      "ป้องกันการลบหรือเขียนทับ Version ที่ได้รับการปกป้องตาม Retention"
    ]
  ],
  [
    "3.6",
    "A data archive has unpredictable access patterns and should move between access tiers automatically based on usage rather than object age. Which feature fits?",
    "Archive มีรูปแบบการเข้าถึงไม่แน่นอน ต้องปรับ Tier อัตโนมัติตาม Usage ไม่ใช่อายุ Object ใช้อะไร",
    "Amazon S3 Glacier Deep Archive|Amazon S3 Intelligent-Tiering|S3 Lifecycle rules|Amazon S3 Standard-IA",
    "1",
    "Intelligent-Tiering ปรับ Access Tiers ตามรูปแบบการเข้าถึง ส่วน Lifecycle Rules กำหนด Transition ตามอายุหรือเงื่อนไขที่ตั้งไว้",
    [
      "",
      "",
      "",
      ""
    ]
  ],
  [
    "3.7",
    "Which TWO AI capabilities are correctly matched to their input and output? (Select TWO.)",
    "สองคู่ AI Capability ใดจับ Input และ Output ถูกต้อง",
    "Transcribe converts speech recordings to text|Translate converts documents into image labels|Comprehend converts text into spoken audio|Textract identifies sentiment from conversation transcripts|Polly converts written text to synthesized speech",
    "4,0",
    "Polly สร้างเสียงจากข้อความ ส่วน Transcribe ถอดเสียงเป็นข้อความ; Comprehend วิเคราะห์ภาษา และ Translate แปลภาษา",
    [
      "Speech-to-Text",
      "Translate แปลภาษาข้อความ",
      "Comprehend วิเคราะห์ NLP",
      "Textract ดึงข้อมูลจากเอกสาร",
      "Text-to-Speech"
    ]
  ],
  [
    "3.7",
    "Which service is intended to run existing Apache Spark processing jobs rather than offer a serverless SQL interface over S3?",
    "บริการใดเหมาะรัน Apache Spark Processing Jobs เดิม ไม่ใช่ Serverless SQL บน S3",
    "Amazon Athena|Amazon Quick Sight|Amazon OpenSearch Service|Amazon EMR",
    "3",
    "EMR รองรับ Big Data Frameworks เช่น Spark/Hadoop ส่วน Athena ให้ SQL Query, Quick Sight ทำ BI และ OpenSearch ทำ Search/Log Analytics",
    [
      "",
      "",
      "",
      ""
    ]
  ],
  [
    "3.7",
    "A developer wants to query newly received streaming records with custom downstream consumers that can independently read retained records. Which service provides the stream?",
    "Developer ต้องการ Streaming Records ให้ Consumer หลายตัวอ่านข้อมูลที่ยังอยู่ใน Stream ได้อย่างอิสระ บริการใด",
    "Amazon Kinesis Data Streams|Amazon SQS|Amazon SNS|Amazon EventBridge",
    "0",
    "Kinesis Data Streams เก็บ Streaming Records ตาม Retention และให้ Consumers อ่านอย่างอิสระ ส่วน SQS เป็น Queue, SNS เป็น Fan-out Notification และ EventBridge Route Events",
    [
      "",
      "",
      "",
      ""
    ]
  ],
  [
    "3.8",
    "Which statement correctly separates a hosted virtual desktop from secure browser access?",
    "ข้อความใดแยก Hosted Virtual Desktop จาก Secure Browser Access ได้ถูกต้อง",
    "Both are primarily cloud contact centers|WorkSpaces provides desktops while WorkSpaces Secure Browser isolates web access|WorkSpaces Secure Browser is a full persistent desktop by default|WorkSpaces is primarily a network VPN tunnel",
    "1",
    "WorkSpaces ให้ Virtual Desktop ส่วน WorkSpaces Secure Browser เน้น Browser Isolation เพื่อเข้าถึง Web Apps อย่างปลอดภัย",
    [
      "Amazon Connect ให้ Contact Center",
      "Desktop ทั้งเครื่องเทียบกับ Browser Session",
      "เน้น Web Access ไม่ใช่ Full Desktop",
      "Client VPN ให้ Network Connectivity"
    ]
  ],
  [
    "3.8",
    "Which TWO pairings correctly describe a CI/CD and application monitoring workflow? (Select TWO.)",
    "สองคู่ใดอธิบาย CI/CD และ Application Monitoring ถูกต้อง",
    "ECR is a managed source-code build executor|CodeBuild compiles and tests source code|X-Ray traces requests through distributed applications|CodePipeline is a database schema conversion engine|Amplify is a container image registry",
    "1,2",
    "CodeBuild ทำ Build/Test และ X-Ray วิเคราะห์ Request Trace ข้าม Components ส่วน CodePipeline จัด Workflow ของ Release",
    [
      "ECR เก็บ Container Images",
      "Build และ Test",
      "Distributed Tracing",
      "CodePipeline จัดลำดับ Release Pipeline",
      "Amplify เน้น Frontend Development/Hosting"
    ]
  ],
  [
    "4.1",
    "Which statement correctly distinguishes a Compute Savings Plan from an On-Demand Capacity Reservation?",
    "ข้อความใดแยก Compute Savings Plan จาก On-Demand Capacity Reservation ถูกต้อง",
    "Savings Plans guarantee available capacity in every AZ|Capacity Reservations automatically discount every reserved hour|Both require an identical three-year commitment|Savings Plans discount eligible usage through spend commitments; Capacity Reservations secure AZ capacity",
    "3",
    "Savings Plans ผูก Spend ต่อชั่วโมงเพื่อรับส่วนลด ส่วน On-Demand Capacity Reservation รับประกัน Capacity ตามเงื่อนไขใน AZ และคิดค่า Capacity ที่จองไว้",
    [
      "Savings Plans ไม่รับประกัน Capacity",
      "ตัว Reservation ไม่ให้ส่วนลดเอง",
      "On-Demand Capacity Reservations ไม่ต้อง Commit สามปี",
      "ส่วนลดจาก Commitment เทียบกับจอง Capacity"
    ]
  ],
  [
    "4.1",
    "Which TWO statements about S3 storage pricing are generally correct? (Select TWO.)",
    "สองข้อความใดเกี่ยวกับราคาของ S3 Storage ถูกต้องโดยทั่วไป",
    "The lowest storage rate always yields the lowest total cost|Transitions between classes always incur no requests charges|Infrequent-access classes may charge retrieval fees|Archival classes may have minimum storage durations|Every class has identical storage and retrieval rates",
    "2,3",
    "เลือก Storage Class จาก Total Cost ตาม Access Pattern ไม่ใช่ราคาเก็บต่อ GB อย่างเดียว เพราะมี Retrieval และ Minimum Duration",
    [
      "ต้องนับ Retrieval Requests และ Duration ด้วย",
      "Transition อาจมีค่า Request ตามเงื่อนไข",
      "บาง Class มี Retrieval Charges",
      "ลบหรือเปลี่ยนก่อนครบอาจมี Minimum Duration Charges",
      "ราคาแต่ละ Class แตกต่างกัน"
    ]
  ],
  [
    "4.1",
    "A company wants physical server isolation but does not require visibility of sockets or placement on a specific host. Which EC2 tenancy option meets that stated requirement most directly?",
    "บริษัทต้องการ Physical Server Isolation แต่ไม่ต้องเห็น Socket หรือควบคุม Placement บน Host เฉพาะ ตัวเลือกใดตรงที่สุด",
    "Reserved Instances|Dedicated Instances|Dedicated Hosts|On-Demand Capacity Reservations",
    "1",
    "Dedicated Instances แยก Hardware จากบัญชีลูกค้ารายอื่นโดยไม่ให้ Host-level Visibility แบบ Dedicated Hosts ส่วน Reservations/RI เน้น Capacity หรือราคา",
    [
      "",
      "",
      "",
      ""
    ]
  ],
  [
    "4.2",
    "Which TWO statements correctly describe AWS Budgets and Cost Anomaly Detection? (Select TWO.)",
    "สองข้อความใดอธิบาย AWS Budgets และ Cost Anomaly Detection ถูกต้อง",
    "Budgets universally blocks every charge when a threshold is reached|Anomaly Detection replaces all itemized billing exports|Both are primarily pre-deployment cost estimators|Budgets can notify when forecasted cost crosses a defined threshold|Cost Anomaly Detection identifies unusual spending patterns",
    "3,4",
    "Budgets ใช้ Threshold ตามงบที่กำหนด ส่วน Cost Anomaly Detection วิเคราะห์รูปแบบค่าใช้จ่ายเพื่อพบความผิดปกติ",
    [
      "ไม่ใช่ Hard Cap ทุกบริการ",
      "Data Exports/CUR ยังใช้ข้อมูลละเอียด",
      "Pricing Calculator ประมาณราคาก่อน Deploy",
      "แจ้งเตือนตาม Budget",
      "ตรวจค่าใช้จ่ายผิดปกติ"
    ]
  ],
  [
    "4.2",
    "Finance needs to analyze spending per product across resources in the same account. Which mechanism supplies the grouping labels rather than merely displaying a cost chart?",
    "Finance ต้องแยกค่าใช้จ่ายตาม Product ของ Resource ใน Account เดียวกัน กลไกใดให้ Label สำหรับจัดกลุ่มไม่ใช่แค่แสดง Chart",
    "Consolidated billing|AWS Cost Explorer|AWS Pricing Calculator|Cost allocation tags",
    "3",
    "Cost Allocation Tags ที่เปิดใช้งานใช้ระบุ Product/Team ของ Resource ส่วน Cost Explorer ใช้วิเคราะห์ข้อมูลตาม Grouping ที่มี",
    [
      "",
      "",
      "",
      ""
    ]
  ],
  [
    "4.2",
    "Which statement distinguishes AWS Cost Explorer from a Cost and Usage Report or CUR 2.0 data export?",
    "ข้อความใดแยก Cost Explorer จาก Cost and Usage Report หรือ CUR 2.0 Data Export ถูกต้อง",
    "Cost Explorer offers interactive cost analysis; CUR exports detailed billing records for further processing|Cost Explorer is solely a pre-deployment estimate|CUR only sends threshold alarms|Both are tools that reserve EC2 capacity",
    "0",
    "Cost Explorer ให้การสำรวจ Cost/Usage และ Forecast ส่วน CUR/Data Exports ให้ Billing Data ระดับรายการสำหรับนำไปประมวลผลต่อ",
    [
      "UI วิเคราะห์เทียบข้อมูลดิบละเอียด",
      "Pricing Calculator ประเมินก่อน Deploy",
      "Budgets แจ้ง Threshold",
      "ไม่ใช่ Capacity Management"
    ]
  ],
  [
    "4.3",
    "A new commercial AWS account wants access to engineers around the clock for technical support without a dedicated TAM. Which currently offered support plan meets the requirement at the lowest tier?",
    "AWS Account เชิงพาณิชย์ใหม่ต้องการเข้าถึง Engineer ตลอดวันเพื่อ Technical Support โดยไม่ต้องมี TAM ประจำ เลือกแผนปัจจุบันระดับต่ำสุดใด",
    "Unified Operations|Business Support+|Basic Support|Enterprise Support",
    "1",
    "Business Support+ เป็นแผนปัจจุบันระดับเริ่มต้นที่มี Technical Support 24/7 สำหรับบัญชีเชิงพาณิชย์ใหม่ ณ พฤศจิกายน 2026; Basic ไม่รวม Technical Case กับ Engineer",
    [
      "แผนสูงกว่าสำหรับระบบสำคัญ",
      "Technical Support 24/7 ระดับเริ่มต้นที่เปิดสมัครทั่วไป",
      "ไม่มี Technical Support Case กับ Engineer",
      "แผนสูงกว่า มี Designated TAM"
    ]
  ],
  [
    "4.3",
    "Which TWO resources match the tasks of obtaining provider compliance reports and purchasing a third-party virtual appliance? (Select TWO.)",
    "สอง Resource ใดตรงกับงานรับ Provider Compliance Reports และซื้อ Virtual Appliance จาก Third-party",
    "AWS Artifact|AWS Marketplace|AWS Audit Manager|AWS Partner Network|AWS Support Center",
    "0,1",
    "Artifact ให้รายงานและข้อตกลง Compliance ของ AWS ส่วน Marketplace ใช้ค้นหาและจัดซื้อ Software/Appliance จากผู้ขายภายนอก",
    [
      "",
      "",
      "",
      "",
      ""
    ]
  ]
];
  const mixed = rows.slice();
  let seed = (20261117 + 16 * 9973) >>> 0;
  for (let i = mixed.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = Math.floor((seed / 4294967296) * (i + 1));
    [mixed[i], mixed[j]] = [mixed[j], mixed[i]];
  }
  window.buildClfLocalExamSet(16, mixed);
  const completedSet = (window.QUIZ_SETS || []).find(set => set.id === 'local-set-16');
  if (completedSet) { completedSet.historicalAnswered = 65; completedSet.historicalScore = 51; }
})();
