from fastapi import APIRouter, Response, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from fpdf import FPDF
import io

router = APIRouter(prefix="/reports", tags=["Reports Engine"])

class WeeklyReportRequest(BaseModel):
    clientName: str
    weightChange: str  # e.g., "-1.2 kg"
    workoutCompletionRate: str  # e.g., "85%"
    dietComplianceRate: str  # e.g., "90%"
    attendanceRate: str  # e.g., "100%"
    mentorNotes: str

class PDFReport(FPDF):
    def header(self):
        # Premium Dark Background Header
        self.set_fill_color(6, 6, 8) # Premium Black
        self.rect(0, 0, 210, 45, "F")
        
        # Logo and Title
        self.set_text_color(0, 82, 255) # Electric Blue
        self.set_font("Arial", "B", 24)
        self.cell(0, 15, "TRANSFORM X", 0, 1, "C")
        
        self.set_text_color(255, 255, 255)
        self.set_font("Arial", "I", 10)
        self.cell(0, 5, "Transform Your Body. Transform Your Life.", 0, 1, "C")
        self.ln(10)

    def footer(self):
        # Position at 1.5 cm from bottom
        self.set_y(-15)
        self.set_font("Arial", "I", 8)
        self.set_text_color(128, 128, 128)
        self.cell(0, 10, f"Page {self.page_no()} | AI Powered Accountability System", 0, 0, "C")

@router.post("/weekly-pdf")
async def generate_weekly_pdf(payload: WeeklyReportRequest):
    try:
        pdf = PDFReport()
        pdf.add_page()
        pdf.set_auto_page_break(auto=True, margin=15)
        
        # Content Setup
        pdf.set_font("Arial", "B", 16)
        pdf.set_text_color(20, 20, 20)
        pdf.cell(0, 15, "WEEKLY TRANSFORMATION REPORT", 0, 1, "L")
        
        # Client Meta
        pdf.set_font("Arial", "B", 12)
        pdf.cell(40, 8, "Client Name:", 0, 0)
        pdf.set_font("Arial", "", 12)
        pdf.cell(0, 8, payload.clientName, 0, 1)
        
        pdf.ln(5)
        
        # Table Header
        pdf.set_fill_color(0, 82, 255) # Electric Blue
        pdf.set_text_color(255, 255, 255)
        pdf.set_font("Arial", "B", 11)
        pdf.cell(80, 10, "Metric Tracked", 1, 0, "L", True)
        pdf.cell(100, 10, "Status / Performance Value", 1, 1, "L", True)
        
        # Table Rows
        pdf.set_text_color(50, 50, 50)
        pdf.set_font("Arial", "", 10)
        
        # Row 1
        pdf.cell(80, 10, "Weight Change", 1, 0, "L")
        pdf.set_font("Arial", "B", 10)
        pdf.cell(100, 10, payload.weightChange, 1, 1, "L")
        
        # Row 2
        pdf.set_font("Arial", "", 10)
        pdf.cell(80, 10, "Workout Completion Rate", 1, 0, "L")
        pdf.set_font("Arial", "B", 10)
        pdf.cell(100, 10, payload.workoutCompletionRate, 1, 1, "L")
        
        # Row 3
        pdf.set_font("Arial", "", 10)
        pdf.cell(80, 10, "Diet Compliance Rate", 1, 0, "L")
        pdf.set_font("Arial", "B", 10)
        pdf.cell(100, 10, payload.dietComplianceRate, 1, 1, "L")
        
        # Row 4
        pdf.set_font("Arial", "", 10)
        pdf.cell(80, 10, "Live Sessions Attendance", 1, 0, "L")
        pdf.set_font("Arial", "B", 10)
        pdf.cell(100, 10, payload.attendanceRate, 1, 1, "L")
        
        pdf.ln(10)
        
        # Mentor Feedback Card
        pdf.set_fill_color(240, 244, 255) # Soft Blue Gray tint
        pdf.rect(10, pdf.get_y(), 190, 45, "F")
        
        pdf.set_font("Arial", "B", 12)
        pdf.set_text_color(0, 82, 255)
        pdf.cell(0, 8, "Dedicated Mentor & Coach Feedback", 0, 1, "L")
        
        pdf.set_text_color(40, 40, 40)
        pdf.set_font("Arial", "I", 10)
        pdf.set_x(12)
        pdf.multi_cell(186, 6, payload.mentorNotes)
        
        # Output PDF to stream
        pdf_bytes = pdf.output()
        
        # Stream the bytes back to the frontend
        return StreamingResponse(
            io.BytesIO(pdf_bytes),
            media_type="application/pdf",
            headers={"Content-Disposition": f"attachment; filename=TransformX_Weekly_{payload.clientName.replace(' ', '_')}.pdf"}
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate PDF: {str(e)}")
