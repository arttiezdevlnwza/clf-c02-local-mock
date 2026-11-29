(() => {
  const data = [
  {
    "id": "N",
    "title": "Networking & Global Infrastructure",
    "summary": "Private subnet ออกเน็ต = NAT; VPC ↔ VPC = Peering; คน ↔ VPC = Client VPN; สำนักงาน ↔ VPC = Site-to-Site VPN; หลาย Network = Transit Gateway; เข้าถึงเฉพาะ Service = PrivateLink/Endpoint. Direct Connect คือสายเฉพาะ ไม่ใช่ VPN. IGW เชื่อม Internet กับ VPC; SG ระดับ ENI แบบ stateful, NACL ระดับ subnet แบบ stateless.",
    "example": "EC2 ใน Private Subnet ดาวน์โหลด patch → NAT + IGW; ผู้ใช้ที่บ้านเข้าระบบบริษัท → Client VPN; สอง VPC ติดต่อกัน → Peering; เปิดเฉพาะ API ให้ VPC ลูกค้า → PrivateLink.",
    "trap": "Region = พื้นที่ภูมิศาสตร์/กฎหมาย; AZ = แยกความเสี่ยงใน Region; Edge = จุดให้บริการใกล้ผู้ใช้; CloudFront = CDN; Outposts = AWS hardware ในสถานที่ลูกค้า. Multi-Region รับมือ Region ล่ม ไม่ใช่ Multi-AZ.",
    "refs": [
      {
        "set": 2,
        "q": 38
      },
      {
        "set": 2,
        "q": 39
      },
      {
        "set": 2,
        "q": 47
      },
      {
        "set": 3,
        "q": 2
      },
      {
        "set": 3,
        "q": 37
      },
      {
        "set": 3,
        "q": 39
      },
      {
        "set": 3,
        "q": 47
      },
      {
        "set": 3,
        "q": 48
      },
      {
        "set": 3,
        "q": 49
      },
      {
        "set": 4,
        "q": 39
      },
      {
        "set": 4,
        "q": 48
      },
      {
        "set": 4,
        "q": 49
      },
      {
        "set": 6,
        "q": 47
      },
      {
        "set": 6,
        "q": 48
      },
      {
        "set": 7,
        "q": 39
      },
      {
        "set": 7,
        "q": 47
      },
      {
        "set": 7,
        "q": 48
      },
      {
        "set": 7,
        "q": 49
      },
      {
        "set": 8,
        "q": 28
      },
      {
        "set": 8,
        "q": 57
      },
      {
        "set": 9,
        "q": 20
      },
      {
        "set": 10,
        "q": 14
      },
      {
        "set": 11,
        "q": 37
      },
      {
        "set": 12,
        "q": 14
      },
      {
        "set": 12,
        "q": 26
      },
      {
        "set": 13,
        "q": 16
      },
      {
        "set": 13,
        "q": 65
      },
      {
        "set": 14,
        "q": 11
      },
      {
        "set": 14,
        "q": 28
      },
      {
        "set": 14,
        "q": 40
      },
      {
        "set": 15,
        "q": 60
      },
      {
        "set": 16,
        "q": 43
      },
      {
        "set": 16,
        "q": 63
      }
    ],
    "wrong": 33,
    "recent": 10,
    "latest": 2,
    "sets": 14
  },
  {
    "id": "O",
    "title": "Monitoring, Audit & Optimization",
    "summary": "CloudWatch = metrics/logs/alarms; CloudTrail = ใครเรียก API; Config = resource configuration เทียบ rule; Trusted Advisor = best-practice checks หลายด้าน; Compute Optimizer = แนะนำ resource จาก utilization; Well-Architected Tool = review workload แล้วได้ risks/improvements.",
    "example": "CPU สูง → CloudWatch; ใครเปิด SSH → CloudTrail; SG ผิด policy → Config; ตรวจ best practices ทั้งบัญชี → Trusted Advisor; EC2 ใหญ่เกินจาก usage → Compute Optimizer; ทบทวน architecture 6 pillars → Well-Architected Tool.",
    "trap": "CloudTrail Event History ไม่รวม S3 GetObject โดยปริยาย ต้องเปิด Data Events. AWS Config noncompliant ไม่ได้หมายความว่าแก้แล้ว. Well-Architected review ไม่ใช่การรับรอง compliance.",
    "refs": [
      {
        "set": 3,
        "q": 21
      },
      {
        "set": 3,
        "q": 25
      },
      {
        "set": 11,
        "q": 31
      },
      {
        "set": 12,
        "q": 17
      },
      {
        "set": 12,
        "q": 52
      },
      {
        "set": 14,
        "q": 23
      },
      {
        "set": 14,
        "q": 24
      },
      {
        "set": 14,
        "q": 64
      },
      {
        "set": 15,
        "q": 5
      },
      {
        "set": 15,
        "q": 20
      },
      {
        "set": 16,
        "q": 27
      },
      {
        "set": 16,
        "q": 30
      }
    ],
    "wrong": 12,
    "recent": 9,
    "latest": 2,
    "sets": 6
  },
  {
    "id": "I",
    "title": "IAM, Policies & Governance",
    "summary": "User = ตัวตน; Group = รวม Users; Role = Assume แล้วได้ temporary credentials; Policy = กำหนดสิทธิ์. AWS managed policy ดูแลโดย AWS; customer managed โดยลูกค้า; inline ผูก identity เดียว. SCP จำกัดขอบเขตสูงสุด ไม่ grant สิทธิ์และไม่ออก credentials.",
    "example": "Lambda อ่าน S3 → IAM Role; พนักงาน SSO หลายบัญชี → IAM Identity Center; ลูกค้า login แอป → Cognito; ตรวจสิทธิ์ออกนอก trust zone → Access Analyzer; คนขอและคนอนุมัติต้องต่างกัน → Separation of duties.",
    "trap": "Organizations จัดบัญชี/OUs; Control Tower ตั้ง landing zone; RAM แชร์ resource; Service Catalog ให้ใช้ผลิตภัณฑ์ที่อนุมัติ. Least privilege = ให้สิทธิ์ขั้นต่ำ; Defense in depth = ป้องกันหลายชั้น.",
    "refs": [
      {
        "set": 2,
        "q": 26
      },
      {
        "set": 2,
        "q": 27
      },
      {
        "set": 3,
        "q": 26
      },
      {
        "set": 3,
        "q": 27
      },
      {
        "set": 4,
        "q": 22
      },
      {
        "set": 4,
        "q": 23
      },
      {
        "set": 5,
        "q": 27
      },
      {
        "set": 5,
        "q": 31
      },
      {
        "set": 7,
        "q": 30
      },
      {
        "set": 8,
        "q": 19
      },
      {
        "set": 9,
        "q": 13
      },
      {
        "set": 10,
        "q": 51
      },
      {
        "set": 11,
        "q": 28
      },
      {
        "set": 11,
        "q": 56
      },
      {
        "set": 12,
        "q": 62
      },
      {
        "set": 14,
        "q": 25
      },
      {
        "set": 16,
        "q": 33
      },
      {
        "set": 16,
        "q": 34
      },
      {
        "set": 16,
        "q": 39
      },
      {
        "set": 16,
        "q": 42
      }
    ],
    "wrong": 20,
    "recent": 6,
    "latest": 4,
    "sets": 12
  },
  {
    "id": "T",
    "title": "Storage, Database & Recovery",
    "summary": "EBS = block volume ผูก AZ; Snapshot สร้าง volume ใหม่ใน AZ อื่นใน Region ได้. EFS = NFS shared file; FSx for Windows = SMB; S3 = object. DataSync ย้ายข้อมูล; Storage Gateway ให้ on-premises ใช้ cloud-backed storage; Backup จัดนโยบาย backup.",
    "example": "NAS → S3 ทุกคืน → DataSync; mount file share เดิมที่มี S3 รองรับ → Storage Gateway; AZ ล่ม → restore EBS snapshot เป็น volume ใหม่ใน AZ อื่น.",
    "trap": "S3 Versioning เก็บรุ่น; Object Lock ป้องกันลบรุ่นที่ได้รับการคุ้มครอง; Lifecycle เปลี่ยน class/expire; Intelligent-Tiering ปรับตาม access. IA ขั้นต่ำ 30 วัน; Glacier Instant/Flexible 90 วัน; Deep Archive 180 วัน; ค่า retrieval/transition ขึ้นกับ class. DynamoDB เป็นฐานข้อมูล persistent; ElastiCache เน้น cache.",
    "refs": [
      {
        "set": 2,
        "q": 50
      },
      {
        "set": 3,
        "q": 45
      },
      {
        "set": 10,
        "q": 44
      },
      {
        "set": 11,
        "q": 15
      },
      {
        "set": 13,
        "q": 3
      },
      {
        "set": 14,
        "q": 43
      },
      {
        "set": 16,
        "q": 15
      },
      {
        "set": 16,
        "q": 23
      },
      {
        "set": 16,
        "q": 25
      }
    ],
    "wrong": 9,
    "recent": 5,
    "latest": 3,
    "sets": 7
  },
  {
    "id": "R",
    "title": "Shared Responsibility",
    "summary": "AWS ดูแล physical infrastructure และ hypervisor; EC2 ลูกค้าดูแล guest OS, application, data และ permissions; RDS แบบ managed AWS ดูแล underlying OS/engine maintenance ส่วนลูกค้าคุม data, access และ maintenance settings ที่เกี่ยวข้อง; Lambda ลูกค้าดูแล code/dependencies/permissions.",
    "example": "Inspector พบ CVE ใน library บน EC2 → ลูกค้าแก้; RDS host OS patch → AWS; S3 เปิด public ผิด → ลูกค้าแก้ policy.",
    "trap": "Patch management เป็น shared control เพราะแต่ละฝ่าย patch ชั้นของตน. AWS compliance report ไม่ได้ทำให้ application ลูกค้าผ่าน compliance อัตโนมัติ.",
    "refs": [
      {
        "set": 3,
        "q": 20
      },
      {
        "set": 8,
        "q": 41
      },
      {
        "set": 12,
        "q": 39
      },
      {
        "set": 13,
        "q": 56
      },
      {
        "set": 13,
        "q": 58
      },
      {
        "set": 16,
        "q": 3
      }
    ],
    "wrong": 6,
    "recent": 4,
    "latest": 1,
    "sets": 5
  },
  {
    "id": "E",
    "title": "Cloud Economics & TCO",
    "summary": "Fixed/Variable แยกตามยอดค่าใช้จ่ายเปลี่ยนตาม usage หรือไม่; CapEx/OpEx แยกตามการลงทุนสินทรัพย์กับค่าใช้จ่ายดำเนินงาน. Economies of scale = ต้นทุนต่อหน่วยลดจากขนาด; Rightsizing = ปรับ resource ให้เหมาะกับงาน; Pay-as-you-go = จ่ายตามใช้.",
    "example": "ซื้อ server → CapEx; ค่าเช่าปีละเท่าเดิม → Fixed และมักเป็น OpEx; ค่า software ต่อ active user → Variable และมักเป็น OpEx. ค่าไฟ cooling และคนดูแลต้องรวมใน TCO.",
    "trap": "อย่าสับสน Variable กับ CapEx: เป็นคนละมิติ. Managed services ช่วยคืนเวลาพนักงานไปทำงานสร้างมูลค่า แม้บิล AWS ไม่ลด.",
    "refs": [
      {
        "set": 3,
        "q": 13
      },
      {
        "set": 4,
        "q": 13
      },
      {
        "set": 4,
        "q": 15
      },
      {
        "set": 5,
        "q": 14
      },
      {
        "set": 6,
        "q": 15
      },
      {
        "set": 9,
        "q": 12
      },
      {
        "set": 10,
        "q": 63
      },
      {
        "set": 11,
        "q": 4
      },
      {
        "set": 12,
        "q": 53
      },
      {
        "set": 15,
        "q": 61
      },
      {
        "set": 16,
        "q": 12
      }
    ],
    "wrong": 11,
    "recent": 3,
    "latest": 1,
    "sets": 10
  },
  {
    "id": "S",
    "title": "Security Services",
    "summary": "WAF กรอง HTTP; Shield ป้องกัน DDoS; Firewall Manager จัด policy ข้ามบัญชี; GuardDuty ตรวจภัย; Inspector ตรวจช่องโหว่; Macie ค้นข้อมูลอ่อนไหว S3; Security Hub รวม findings; Detective สืบสวน.",
    "example": "เว็บถูก SQL injection → WAF; traffic flood → Shield; มี suspicious API calls → GuardDuty; ต้องหาสาเหตุหลัง finding → Detective; สแกน CVE → Inspector.",
    "trap": "KMS = managed encryption keys; CloudHSM = dedicated HSM; ACM = TLS certificate; Secrets Manager = เก็บ/rotate secret.",
    "refs": [
      {
        "set": 2,
        "q": 31
      },
      {
        "set": 2,
        "q": 32
      },
      {
        "set": 2,
        "q": 33
      },
      {
        "set": 3,
        "q": 23
      },
      {
        "set": 3,
        "q": 24
      },
      {
        "set": 3,
        "q": 31
      },
      {
        "set": 3,
        "q": 33
      },
      {
        "set": 5,
        "q": 33
      },
      {
        "set": 5,
        "q": 34
      },
      {
        "set": 8,
        "q": 14
      },
      {
        "set": 8,
        "q": 61
      },
      {
        "set": 9,
        "q": 15
      },
      {
        "set": 10,
        "q": 3
      },
      {
        "set": 10,
        "q": 35
      },
      {
        "set": 12,
        "q": 16
      },
      {
        "set": 13,
        "q": 32
      },
      {
        "set": 15,
        "q": 57
      }
    ],
    "wrong": 17,
    "recent": 3,
    "latest": 0,
    "sets": 9
  },
  {
    "id": "W",
    "title": "Well-Architected 6 Pillars",
    "summary": "Operational Excellence = ดำเนินงาน/ปรับปรุง; Security = ปกป้อง; Reliability = ฟื้นจาก failure; Performance Efficiency = ตรงเป้า latency/throughput; Cost Optimization = คุ้มค่า; Sustainability = ลดผลกระทบสิ่งแวดล้อม.",
    "example": "ทำ deployment เป็น code → Operational Excellence; ทดสอบ recovery → Reliability; เลือก instance ตาม latency → Performance Efficiency; ซื้อส่วนลด → Cost Optimization; ลบข้อมูลหมดอายุ → Sustainability.",
    "trap": "Stop guessing capacity = Reliability; Democratize advanced technologies = Performance Efficiency. ดูเป้าหมายหลัก ไม่ใช่ผลข้างเคียง เช่น ลดบิลไม่เท่ากับลดพลังงาน.",
    "refs": [
      {
        "set": 3,
        "q": 8
      },
      {
        "set": 4,
        "q": 6
      },
      {
        "set": 8,
        "q": 6
      },
      {
        "set": 9,
        "q": 62
      },
      {
        "set": 10,
        "q": 33
      },
      {
        "set": 11,
        "q": 5
      },
      {
        "set": 12,
        "q": 43
      },
      {
        "set": 12,
        "q": 46
      },
      {
        "set": 13,
        "q": 35
      }
    ],
    "wrong": 9,
    "recent": 3,
    "latest": 0,
    "sets": 8
  },
  {
    "id": "U",
    "title": "Support Plans & AWS Resources",
    "summary": "Basic ฟรี: account/billing ไม่ใช่ technical engineer cases; Business Support+ $29 ขั้นต่ำ/บัญชี/เดือน: technical 24/7; Enterprise $5,000: designated TAM; Unified Operations $50,000: ดูแลระบบ mission-critical. ราคาเป็นขั้นต่ำ ไม่ใช่ flat fee.",
    "example": "ต้องการ technical case ราคาต่ำสุดสำหรับบัญชี commercial ใหม่ → Business Support+; ซื้อ third-party software → Marketplace; ดาวน์โหลดรายงาน AWS compliance → Artifact.",
    "trap": "Audit Manager เก็บหลักฐาน audit ลูกค้า; APN เครือข่ายพันธมิตร; Professional Services ช่วยทำโครงการ; Prescriptive Guidance คู่มือ; Support Center เปิด case; re:Post ถามตอบ. แผน Developer/Business/Enterprise On-Ramp เดิมอยู่ระหว่างยุติทั่วไป 1 ม.ค. 2027.",
    "refs": [
      {
        "set": 2,
        "q": 64
      },
      {
        "set": 8,
        "q": 12
      },
      {
        "set": 10,
        "q": 40
      },
      {
        "set": 12,
        "q": 40
      },
      {
        "set": 16,
        "q": 55
      }
    ],
    "wrong": 5,
    "recent": 2,
    "latest": 1,
    "sets": 5
  },
  {
    "id": "M",
    "title": "Migration & AWS CAF",
    "summary": "7Rs: Rehost ย้ายแทบไม่แก้; Replatform ปรับบางส่วน; Refactor เปลี่ยน architecture; Repurchase เปลี่ยนผลิตภัณฑ์; Relocate ย้าย infrastructure/platform; Retain เก็บไว้; Retire เลิกใช้. Discovery สำรวจ server/dependencies; Evaluator ประเมิน business case; Hub ติดตาม; MGN ย้าย server; DMS ย้าย data; SCT แปลง schema.",
    "example": "ย้าย VM ตรง ๆ → Rehost; เปลี่ยน database ไป managed engine → Replatform; เขียนแอปใหม่แบบ microservices → Refactor; สำรวจเครื่องก่อนย้าย → Discovery; ประเมินต้นทุน → Evaluator.",
    "trap": "CAF Perspectives: Business, People, Governance, Platform, Security, Operations. Phases: Envision (เป้าหมาย) → Align (ช่องว่าง) → Launch (pilot) → Scale (ขยายผล).",
    "refs": [
      {
        "set": 2,
        "q": 11
      },
      {
        "set": 2,
        "q": 12
      },
      {
        "set": 2,
        "q": 46
      },
      {
        "set": 3,
        "q": 10
      },
      {
        "set": 4,
        "q": 11
      },
      {
        "set": 5,
        "q": 11
      },
      {
        "set": 7,
        "q": 9
      },
      {
        "set": 7,
        "q": 11
      },
      {
        "set": 8,
        "q": 43
      },
      {
        "set": 9,
        "q": 42
      },
      {
        "set": 10,
        "q": 65
      },
      {
        "set": 11,
        "q": 54
      },
      {
        "set": 12,
        "q": 19
      },
      {
        "set": 12,
        "q": 36
      }
    ],
    "wrong": 14,
    "recent": 2,
    "latest": 0,
    "sets": 10
  },
  {
    "id": "C",
    "title": "Cloud Benefits & Resilience",
    "summary": "Agility = สร้าง/ทดลองเร็ว; Elasticity = เพิ่มและลด capacity ตาม demand; Scalability = รองรับการเติบโต; HA = พร้อมใช้งานสูง อาจหยุดสั้นช่วง failover; Fault tolerance = ทำงานต่อแม้ส่วนประกอบเสีย; Durability = ข้อมูลไม่สูญหาย.",
    "example": "เปิด test environment ใน 5 นาที → Agility; เพิ่ม EC2 ช่วง flash sale แล้วลดกลับ → Elasticity; มีระบบสำรองทำงานต่อโดยไม่สะดุด → Fault tolerance; รูปใน S3 ไม่สูญหาย → Durability.",
    "trap": "ดูว่าคำถามเน้นเวลาเตรียมงาน, ขนาดโหลด, uptime หรือการคงอยู่ของข้อมูล ไม่ใช่เลือกตามคำว่า cloud เฉย ๆ.",
    "refs": [
      {
        "set": 2,
        "q": 1
      },
      {
        "set": 2,
        "q": 3
      },
      {
        "set": 2,
        "q": 16
      },
      {
        "set": 3,
        "q": 3
      },
      {
        "set": 3,
        "q": 4
      },
      {
        "set": 3,
        "q": 15
      },
      {
        "set": 4,
        "q": 1
      },
      {
        "set": 4,
        "q": 3
      },
      {
        "set": 5,
        "q": 4
      },
      {
        "set": 9,
        "q": 40
      },
      {
        "set": 11,
        "q": 53
      },
      {
        "set": 12,
        "q": 2
      },
      {
        "set": 13,
        "q": 38
      }
    ],
    "wrong": 13,
    "recent": 2,
    "latest": 0,
    "sets": 8
  },
  {
    "id": "P",
    "title": "EC2 Pricing & Cost Management",
    "summary": "On-Demand ไม่ commit; Spot ถูกแต่ interrupt ได้; RI ส่วนลดตาม commitment/เงื่อนไข; Savings Plans commit เงินต่อชั่วโมง; Capacity Reservations จอง capacity ใน AZ โดยไม่ได้ส่วนลดเอง; Dedicated Hosts ให้ host-level licensing/visibility; Dedicated Instances แยก hardware.",
    "example": "งาน batch ทนหยุด → Spot; ต้องมี EC2 พร้อมใน AZ วัน launch → Capacity Reservation; commit $/hour 3 ปี → Savings Plans. ประเมินราคาก่อน deploy → Pricing Calculator.",
    "trap": "Budgets แจ้งตาม threshold; Cost Explorer วิเคราะห์ย้อนหลัง/forecast; CUR/Data Exports ข้อมูลบิลละเอียด; Anomaly Detection ค่าใช้จ่ายผิดปกติ; tags แบ่งต้นทุน; consolidated billing รวมบิล.",
    "refs": [
      {
        "set": 2,
        "q": 60
      },
      {
        "set": 3,
        "q": 60
      },
      {
        "set": 3,
        "q": 61
      },
      {
        "set": 4,
        "q": 60
      },
      {
        "set": 4,
        "q": 62
      },
      {
        "set": 5,
        "q": 62
      },
      {
        "set": 10,
        "q": 1
      },
      {
        "set": 12,
        "q": 48
      },
      {
        "set": 13,
        "q": 55
      }
    ],
    "wrong": 9,
    "recent": 2,
    "latest": 0,
    "sets": 7
  },
  {
    "id": "D",
    "title": "Compute & Deployment",
    "summary": "ECS/EKS = orchestration (EKS คือ Kubernetes); Fargate = serverless container compute; ECR = image registry; Lambda = function ตาม event; Beanstalk = deploy app พร้อมจัด environment; CloudFormation = template; CDK = นิยาม infrastructure ด้วยภาษา programming; CLI = คำสั่ง; CloudShell = shell ผ่าน browser.",
    "example": "ใช้ ECS แต่ไม่อยากดูแล worker server → Fargate; upload S3 แล้วรัน function → Lambda; ใช้ TypeScript สร้าง IaC → CDK; deploy template → CloudFormation.",
    "trap": "Container โดยทั่วไปแชร์ host kernel; VM มี guest OS แยก. ECS ไม่ใช่ compute host และ Fargate ไม่ใช่ orchestrator.",
    "refs": [
      {
        "set": 2,
        "q": 37
      },
      {
        "set": 4,
        "q": 42
      },
      {
        "set": 4,
        "q": 43
      },
      {
        "set": 5,
        "q": 37
      },
      {
        "set": 5,
        "q": 42
      },
      {
        "set": 7,
        "q": 36
      },
      {
        "set": 10,
        "q": 38
      },
      {
        "set": 13,
        "q": 2
      }
    ],
    "wrong": 8,
    "recent": 1,
    "latest": 0,
    "sets": 6
  },
  {
    "id": "A",
    "title": "Analytics & AI/ML",
    "summary": "Athena = SQL บน S3; Glue = ETL/catalog; EMR = Spark/Hadoop; Redshift = data warehouse; Quick Sight = BI; Bedrock = foundation models; SageMaker AI = สร้าง/train/deploy model.",
    "example": "ข้อความ → เสียง = Polly; เสียง → ข้อความ = Transcribe; Translate แปลภาษา; Lex chatbot; Comprehend วิเคราะห์ sentiment; Textract อ่านเอกสาร; Rekognition วิเคราะห์ภาพ/วิดีโอ.",
    "trap": "เลือกจาก input/output ของโจทย์ ไม่ใช่แค่ชื่อบริการ AI. Polly = พูด; Transcribe = ถอดเสียง.",
    "refs": [
      {
        "set": 4,
        "q": 54
      },
      {
        "set": 5,
        "q": 53
      },
      {
        "set": 11,
        "q": 33
      },
      {
        "set": 11,
        "q": 57
      },
      {
        "set": 15,
        "q": 10
      }
    ],
    "wrong": 5,
    "recent": 1,
    "latest": 0,
    "sets": 4
  },
  {
    "id": "X",
    "title": "Messaging, Developer & End-user Services",
    "summary": "SQS คิว; SNS fan-out; EventBridge route event; Step Functions workflow; Kinesis Data Streams streaming records; IoT Core เชื่อม devices; SES ส่ง email; Connect contact center. CodeBuild build/test; CodePipeline จัด pipeline; X-Ray trace requests; Amplify host frontend.",
    "example": "ต้อง buffer งานให้ worker → SQS; กระจายข้อความหลาย subscriber → SNS; retry/branch workflow → Step Functions; โทรศัพท์ศูนย์บริการ → Connect.",
    "trap": "WorkSpaces = desktop ทั้งเครื่อง; AppStream 2.0 (WorkSpaces Applications) = stream app; WorkSpaces Secure Browser = web browser; Client VPN = network access.",
    "refs": [
      {
        "set": 2,
        "q": 55
      },
      {
        "set": 3,
        "q": 55
      },
      {
        "set": 3,
        "q": 57
      },
      {
        "set": 6,
        "q": 57
      },
      {
        "set": 7,
        "q": 56
      },
      {
        "set": 7,
        "q": 57
      },
      {
        "set": 9,
        "q": 39
      }
    ],
    "wrong": 7,
    "recent": 0,
    "latest": 0,
    "sets": 5
  }
];
  const root = document.getElementById('quickWeaknessReview');
  if (!root) return;
  const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  let mode = 'recent';
  function render() {
    const sorted = data.slice().sort((a,b) => mode === 'all' ? b.wrong-a.wrong || b.recent-a.recent : b.recent-a.recent || b.latest-a.latest || b.wrong-a.wrong);
    root.innerHTML = '<div class="qw-summary"><div><strong>862/1,040</strong><span>คะแนนสะสม 82.88%</span></div><div><strong>178 ข้อ</strong><span>ผิดสะสม 16 ชุด</span></div><div><strong>53 ข้อ</strong><span>ผิด Set 12–16</span></div><div><strong>14 ข้อ</strong><span>ผิด Set 16</span></div></div><p class="dashboard-note">เรียงตามจำนวนข้อผิด 5 ชุดล่าสุด (Set 12–16) เป็นค่าเริ่มต้น เพื่อเน้นจุดที่ยังไม่แม่น สลับดูยอดสะสมได้ จัดแต่ละข้อเข้ากลุ่มหลักเพียงหนึ่งกลุ่ม ไม่ใช่อัตราผิดรายหัวข้อหรือการคาดการณ์ข้อสอบจริง ไม่รวม Pre-study และ Learning Hub</p><div class="qw-actions"><button type="button" class="ghost" data-mode="recent" aria-pressed="'+(mode==='recent')+'">เน้น 5 ชุดล่าสุด</button><button type="button" class="ghost" data-mode="all" aria-pressed="'+(mode==='all')+'">ผิดสะสมทั้งหมด</button></div><div class="qw-grid">'+sorted.map((g,i)=>'<article class="qw-card"><h4>'+ (i+1)+'. '+esc(g.title)+'</h4><div class="qw-counts"><strong>'+g.wrong+' ผิดสะสม</strong><span>'+g.recent+' ผิด 5 ชุดล่าสุด</span><span>'+g.latest+' ผิด Set 16</span></div><p><b>จำหลัก:</b> '+esc(g.summary)+'</p><p class="qw-example"><b>ตัวอย่าง:</b> '+esc(g.example)+'</p><p><b>ระวัง:</b> '+esc(g.trap)+'</p><details><summary>ดูข้อผิดที่อ้างอิง ('+g.wrong+' ข้อ / '+g.sets+' ชุด)</summary><p>'+g.refs.map(r=>'Set '+r.set+' Q'+r.q).join(' · ')+'</p></details></article>').join('')+'</div><p class="dashboard-note">Support Plans ตรวจสอบ 29 Nov 2026: <a href="https://aws.amazon.com/premiumsupport/plans/" target="_blank" rel="noopener noreferrer">AWS plan comparison</a> · <a href="https://aws.amazon.com/premiumsupport/faqs/" target="_blank" rel="noopener noreferrer">AWS transition FAQ</a>. เนื้อหาส่วนอื่นสรุปจาก Review History ของ Local Mock.</p>';
    root.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.mode;render();}));
  }
  render();
})();
