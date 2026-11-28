-- CreateTable
CREATE TABLE "quiz_answers" (
    "id" SERIAL NOT NULL,
    "quiz_id" TEXT NOT NULL,
    "visitor_id" TEXT NOT NULL,
    "chosen" TEXT NOT NULL,
    "is_correct" BOOLEAN NOT NULL,
    "attempt" INTEGER NOT NULL DEFAULT 1,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "quiz_answers_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "quiz_answers_quiz_id_idx" ON "quiz_answers"("quiz_id");
