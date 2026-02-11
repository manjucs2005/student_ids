import React, { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "./IDCardsPage.css";

const COLLEGE_NAME = "Government Engineering College, Talakal, Koppal";
const COLLEGE_SHORT = "GEC Talakal";

export default function IDCardsPage() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("ss_students_v2") || "[]");
    setStudents(data);
  }, []);

  /** 🔵 High-Quality PNG Export */
  const downloadPNG = async (id) => {
    const card = document.getElementById(`id-card-${id}`);

    const canvas = await html2canvas(card, {
      scale: 5,              // SUPER HIGH QUALITY
      useCORS: true,
      backgroundColor: "#ffffff",
    });

    const dataUrl = canvas.toDataURL("image/png", 1.0);

    const link = document.createElement("a");
    link.download = `${id}_ID_Card.png`;
    link.href = dataUrl;
    link.click();
  };

  /** 🔴 High-Quality PDF Export */
  const downloadPDF = async (id) => {
    const card = document.getElementById(`id-card-${id}`);

    const canvas = await html2canvas(card, {
      scale: 5,
      useCORS: true,
      backgroundColor: "#ffffff",
    });

    const img = canvas.toDataURL("image/png", 1.0);

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(img, "PNG", 0, 10, pdfWidth, pdfHeight);
    pdf.save(`${id}_ID_Card.pdf`);
  };

  /** 🖨 Print Clean ID Card */
  const printCard = async (id) => {
    const card = document.getElementById(`id-card-${id}`);

    const canvas = await html2canvas(card, {
      scale: 5,
      useCORS: true,
      backgroundColor: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/png", 1.0);
    const printWindow = window.open("", "_blank");

    printWindow.document.write(`
      <html>
        <head><title>Print ID Card</title></head>
        <body style="margin:0">
          <img src="${imgData}" style="width:100%;"/>
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.print();
  };

  /** ❌ Delete Student */
  const deleteStudent = (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    const updated = students.filter((s) => s.id !== id);
    setStudents(updated);
    localStorage.setItem("ss_students_v2", JSON.stringify(updated));
  };

  return (
    <div className="idcards-page">
      <div className="header">
        <h2>Student ID Cards</h2>
        <p>Download or print your digitally generated ID cards</p>
      </div>

      {students.length === 0 ? (
        <div className="empty-box">
          <h3>No Students Found</h3>
          <p>Please register students to view ID cards.</p>
        </div>
      ) : (
        <div className="id-grid">
          {students.map((stu) => (
            <div className="id-wrapper" key={stu.id}>

              {/* ⭐ ID CARD ⭐ */}
              <div className="id-card" id={`id-card-${stu.id}`}>

                <div className="id-header">
                  <h3>{COLLEGE_NAME}</h3>
                </div>

                <div className="photo-area">
                  <img
                    src={stu.profileImage || "/placeholder.png"}
                    alt="student"
                    className="student-photo"
                  />
                </div>

                <div className="info-area">
                  <h2 className="name">{stu.fullName}</h2>
                  <p className="usn">USN: {stu.usn}</p>
                  <p><strong>ID:</strong> {stu.id}</p>
                  <p><strong>Email:</strong> {stu.email || "-"}</p>
                  <p><strong>Mobile:</strong> {stu.mobile || "-"}</p>
                  <p><strong>DOB:</strong> {stu.dob || "-"}</p>
                  <p><strong>Branch:</strong> {stu.branch || "-"}</p>
                  <p><strong>Year:</strong> {stu.year || "-"}</p>
                  <p><strong>Blood Group:</strong> {stu.bloodGroup || "-"}</p>
                </div>

                <div className="qr-area">
                  <QRCodeSVG
                    value={JSON.stringify({
                      id: stu.id,
                      name: stu.fullName,
                      usn: stu.usn,
                    })}
                    size={85}
                  />
                  <p className="college-short">{COLLEGE_SHORT}</p>
                </div>
              </div>

              {/* ⭐ ACTION BUTTONS ⭐ */}
              <div className="id-actions">
                <button onClick={() => downloadPNG(stu.id)} className="download-btn">
                  ⬇ PNG
                </button>

                <button onClick={() => downloadPDF(stu.id)} className="download-btn">
                  📄 PDF
                </button>

                <button onClick={() => printCard(stu.id)} className="print-btn">
                  🖨 Print
                </button>

                <button onClick={() => deleteStudent(stu.id)} className="delete-btn">
                  🗑 Remove
                </button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}
