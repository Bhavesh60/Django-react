FROM python:3.10-slim

WORKDIR /app

RUN apt-get update && apt-get install -y gcc libpq-dev --no-install-recommends \
    && rm -rf /var/lib/apt/lists/*


COPY ./deveopsassig/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt


COPY . .


EXPOSE 8000


CMD ["sh", "-c", "python manage.py migrate && gunicorn deveopsassig.wsgi:application --bind 0.0.0.0:8000"]
