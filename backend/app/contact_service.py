import smtplib
import uuid
from email.message import EmailMessage
import httpx
from .config import (
    CONTACT_TO_EMAIL,
    CONTACT_WEBHOOK_URL,
    SMTP_HOST,
    SMTP_PASSWORD,
    SMTP_PORT,
    SMTP_USER,
)
from .models import ContactRequest, ContactResponse


async def process_contact_submission(payload: ContactRequest) -> ContactResponse:
    # Honeypot spam check — reject silently with generic status
    if payload.website and payload.website.strip():
        return ContactResponse(
            status="not_configured",
            message="Submission rejected by spam protection.",
        )

    reference_id = uuid.uuid4().hex[:10].upper()

    # Option 1: Webhook delivery (e.g., Formspree, Slack/Discord webhook, Make, custom endpoint)
    if CONTACT_WEBHOOK_URL:
        try:
            async with httpx.AsyncClient(timeout=10.0) as client:
                res = await client.post(
                    CONTACT_WEBHOOK_URL,
                    json={
                        "reference_id": reference_id,
                        "name": payload.name.strip(),
                        "email": str(payload.email),
                        "subject": payload.subject.strip(),
                        "message": payload.message.strip(),
                    },
                )
                if 200 <= res.status_code < 300:
                    return ContactResponse(
                        status="sent",
                        message=f"Thank you, {payload.name.strip()}. Your message was delivered (Ref: {reference_id}).",
                        reference_id=reference_id,
                    )
        except Exception:
            pass

    # Option 2: SMTP email delivery
    if SMTP_HOST and SMTP_USER and SMTP_PASSWORD and CONTACT_TO_EMAIL:
        try:
            email_msg = EmailMessage()
            email_msg["Subject"] = f"[Portfolio Contact #{reference_id}] {payload.subject.strip()}"
            email_msg["From"] = SMTP_USER
            email_msg["To"] = CONTACT_TO_EMAIL
            email_msg["Reply-To"] = str(payload.email)
            email_msg.set_content(
                f"Name: {payload.name.strip()}\n"
                f"Email: {payload.email}\n"
                f"Subject: {payload.subject.strip()}\n"
                f"Reference: {reference_id}\n\n"
                f"{payload.message.strip()}\n"
            )
            with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=10) as server:
                server.starttls()
                server.login(SMTP_USER, SMTP_PASSWORD)
                server.send_message(email_msg)

            return ContactResponse(
                status="sent",
                message=f"Thank you, {payload.name.strip()}. Your message has been sent (Ref: {reference_id}).",
                reference_id=reference_id,
            )
        except Exception:
            pass

    # Honest reporting when no delivery provider is configured yet (never fake success)
    return ContactResponse(
        status="not_configured",
        message=(
            "Your message passed validation, but email/webhook delivery is not configured on the backend yet. "
            "Configure SMTP_* or CONTACT_WEBHOOK_URL in backend/.env, or reach out directly via LinkedIn."
        ),
        reference_id=reference_id,
    )
