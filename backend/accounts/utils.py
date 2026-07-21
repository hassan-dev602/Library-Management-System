import logging

from django.conf import settings
from django.core.mail import EmailMessage


logger = logging.getLogger(__name__)


def send_normal_email(data):
    """
    Send a plain text email using Django's configured email backend.

    Expected data dictionary:
        - email_subject: Subject of the email
        - email_body: Main email message/body
        - to_email: Recipient email address

    Returns:
        bool: True if the email was sent successfully, otherwise False.
    """

    email_subject = data.get("email_subject")
    email_body = data.get("email_body")
    to_email = data.get("to_email")

    # Avoid sending incomplete emails and make debugging easier.
    if not email_subject or not email_body or not to_email:
        logger.warning(
            "Email was not sent because subject, body, or recipient is missing."
        )
        return False

    from_email = getattr(
        settings,
        "DEFAULT_FROM_EMAIL",
        getattr(settings, "EMAIL_HOST_USER", None),
    )

    email = EmailMessage(
        subject=email_subject,
        body=email_body,
        from_email=from_email,
        to=[to_email],
    )

    try:
        email.send(fail_silently=False)
        logger.info("Email sent successfully to %s", to_email)
        return True

    except Exception:
        # Log the full error traceback without exposing it to the API response.
        logger.exception("Failed to send email to %s", to_email)
        return False