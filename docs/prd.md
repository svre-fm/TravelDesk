# Product Requirements: IES - Information System
Last updated: 17 Dec 2026 · Owner: Product Owner · Client: International Engineering School

## Product Goal
> นักศึกษาคณะวิศวกรรมศาสตร์เตรียม ส่ง และติดตามสถานะเอกสารขออนุมัติเดินทางต่างประเทศได้ในระบบเดียว และภาควิชากับศูนย์อินเตอร์ตรวจสอบ อนุมัติ และออกเอกสารหลักได้ภายใน 3 วันทำการ ภายใน Release 2

## Success metrics
| Metric | Baseline | Target (Release 2) | How and when measured |
| :--- | :--- | :--- | :--- |
| เวลาในการเตรียมเอกสารและส่งเอกสารของนักศึกษา (ตั้งแต่กดสร้างคำขอจนถึงกดยืนยันการส่ง) | 3-5 วันทำการ (ประเมินจากการขั้นตอนเดิมที่นักศึกษาต้องติดต่อหลายฝ่าย) | ≤ 2 วันทำการ | ดู timestamp ตอนกดสร้างคำขอและตอนกดยืนยันการส่งในระบบ สรุปผลตอน Release 2 review |
| เวลาในการตรวจสอบและอนุมัติการยื่นคำขอของภาควิชาและศูนย์อินเตอร์ | 5-7 วันทำการ | ≤ 3 วันทำการ | ดู timestamp ตอนภาควิชาเริ่มตรวจ จนศูนย์อินเตอร์อนุมัติ สรุปผลตอน Release 2 review |
| อัตราการตีกลับเอกสารของนักศึกษา เพราะเอกสารไม่ครบถ้วน หรือข้อมูลผิดพลาด | 30% ของเอกสารทั้งหมด (ประเมินจากการส่งเอกสารแบบเดิม) | ≤ 10% ของคำขอทั้งหมด | คำนวณจากจำนวนคำขอที่มีสถานะตีกลับ หารด้วยจำนวนคำขอที่ยื่นทั้งหมดในระบบ สรุปผลตอน Release 2 review |
เวลาในการจัดทำเอกสารหลัก 1 ฉบับ (เอกสาร ) พร้อมลิงก์เอกสารแนบสำหรับยื่น e-doc | อย่างน้อย  2-3 วันทำการ (ประเมินจากเจ้าหน้าที่รวบรวมเอกสารเอง) | ≤  30 นาที (ระบบสร้างเอกสารอัตโนมัติ) | จับเวลาเจ้าหน้าที่ศูนย์อินเตอร์ทำเอกสารหลักด้วยระบบกับคำขอทดสอบ ในช่วงทดสอบก่อน Release 2 review

## Epics
- การยื่นคำร้องและเอกสารประกอบ (นักศึกษา) · [board view](https://github.com/users/svre-fm/projects/6/views/2?filterQuery=epic%3A%22%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%A2%E0%B8%B7%E0%B9%88%E0%B8%99%E0%B8%84%E0%B8%B3%E0%B8%A3%E0%B9%89%E0%B8%AD%E0%B8%87%E0%B9%81%E0%B8%A5%E0%B8%B0%E0%B9%80%E0%B8%AD%E0%B8%81%E0%B8%AA%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%81%E0%B8%AD%E0%B8%9A+%28%E0%B8%99%E0%B8%B1%E0%B8%81%E0%B8%A8%E0%B8%B6%E0%B8%81%E0%B8%A9%E0%B8%B2%29%22)
- การเข้าสู่ระบบและการจัดการสิทธิ์ · [board view](https://github.com/users/svre-fm/projects/6/views/2?filterQuery=epic%3A%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B9%80%E0%B8%82%E0%B9%89%E0%B8%B2%E0%B8%AA%E0%B8%B9%E0%B9%88%E0%B8%A3%E0%B8%B0%E0%B8%9A%E0%B8%9A%E0%B9%81%E0%B8%A5%E0%B8%B0%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%88%E0%B8%B1%E0%B8%94%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B4%E0%B8%97%E0%B8%98%E0%B8%B4%E0%B9%8C)
- ประสบการณ์ผู้ใช้ (UX/UI) · [board view](https://github.com/users/svre-fm/projects/6/views/2?filterQuery=epic%3A%22%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%AA%E0%B8%9A%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%93%E0%B9%8C%E0%B8%9C%E0%B8%B9%E0%B9%89%E0%B9%83%E0%B8%8A%E0%B9%89+%28UX%2FUI%29%22)
- โครงสร้างระบบและ DevOps · [board view](https://github.com/users/svre-fm/projects/6/views/2?filterQuery=epic%3A%22Dashboard+%E0%B9%81%E0%B8%AA%E0%B8%94%E0%B8%87%E0%B8%AA%E0%B8%96%E0%B8%B4%E0%B8%95%E0%B8%B4%E0%B8%82%E0%B8%AD%E0%B8%87%E0%B8%99%E0%B8%B1%E0%B8%81%E0%B8%A8%E0%B8%B6%E0%B8%81%E0%B8%A9%E0%B8%B2%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B9%84%E0%B8%9B%E0%B8%95%E0%B9%88%E0%B8%B2%E0%B8%87%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%97%E0%B8%A8%22)
- การตรวจสอบเอกสารคำร้อง (ศูนย์อินเตอร์) · [board view](https://github.com/users/svre-fm/projects/6/views/2?filterQuery=epic%3A%22%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%95%E0%B8%A3%E0%B8%A7%E0%B8%88%E0%B8%AA%E0%B8%AD%E0%B8%9A%E0%B9%80%E0%B8%AD%E0%B8%81%E0%B8%AA%E0%B8%B2%E0%B8%A3%E0%B8%84%E0%B8%B3%E0%B8%A3%E0%B9%89%E0%B8%AD%E0%B8%87+%28%E0%B8%A8%E0%B8%B9%E0%B8%99%E0%B8%A2%E0%B9%8C%E0%B8%AD%E0%B8%B4%E0%B8%99%E0%B9%80%E0%B8%95%E0%B8%AD%E0%B8%A3%E0%B9%8C%29%22)
- การอนุมัติเอกสารคำร้อง (ภาควิชา) · [board view](https://github.com/users/svre-fm/projects/6/views/2?filterQuery=epic%3A%22%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AD%E0%B8%99%E0%B8%B8%E0%B8%A1%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B9%80%E0%B8%AD%E0%B8%81%E0%B8%AA%E0%B8%B2%E0%B8%A3%E0%B8%84%E0%B8%B3%E0%B8%A3%E0%B9%89%E0%B8%AD%E0%B8%87+%28%E0%B8%A0%E0%B8%B2%E0%B8%84%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2%29%22)
- Dashboard แสดงสถิติของนักศึกษาที่ไปต่างประเทศ · [board view](https://github.com/users/svre-fm/projects/6/views/2?filterQuery=epic%3A%22Dashboard+%E0%B9%81%E0%B8%AA%E0%B8%94%E0%B8%87%E0%B8%AA%E0%B8%96%E0%B8%B4%E0%B8%95%E0%B8%B4%E0%B8%82%E0%B8%AD%E0%B8%87%E0%B8%99%E0%B8%B1%E0%B8%81%E0%B8%A8%E0%B8%B6%E0%B8%81%E0%B8%A9%E0%B8%B2%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B9%84%E0%B8%9B%E0%B8%95%E0%B9%88%E0%B8%B2%E0%B8%87%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%97%E0%B8%A8%22)

## Out of scope
- ไม่แทนที่ e-doc ของมหาวิทยาลัย ระบบมีหน้าที่เพียงรวบรวมเอกสารเพื่อย่นระยะเวลาการติดต่อระหว่างนักศึกษา ภาควิชา และ IES
- ระบบไม่ส่งเรื่องไปยังสถานทูต มีหน้าที่เพียงแค่ระบบจัดการเอกสารขออนุมัติเดินทางภายในมหาวิทยาลัยเท่านั้น
- ระบบจะไม่ตรวจสอบความถูกต้องของเอกสารเบื้องต้น เช่น ความถูกต้องของภาษา ตรวจสอบ passport หมดอายุฯ ในส่วนนี้จะคณะ หรือ IES เป็นผู้ตรวจสอบความถูกต้อง (Human-in-the-loop) ระบบมีหน้าที่แจ้งและรวบรวมเอกสารเพียงเท่านั้น

## Links
[Product Backlog board](https://github.com/users/svre-fm/projects/6/views/2) · [Figma](https://www.figma.com/design/Fu0aQ4YHWbrWMbGkhYdeyP/Prototype-IES?node-id=0-1&p=f&t=3vFuWr4pzdzCPoe7-0) · [Meeting notes (Notion)](https://periodic-twine-427.notion.site/IES-Information-system-fb5b63554f538212bb328126cc30f74d)
