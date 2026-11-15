import { createQuestion } from '@renderer/services/api'
import QuestionForm from '@renderer/components/question/QuestionForm'

/* ---------- New Question ---------- */

function NewQuestion(): React.JSX.Element {
  return (
    <QuestionForm
      mode="create"
      initialQuestion={undefined}
      onSubmit={async (question) => {
        await createQuestion(question)
      }}
      onCancel={() => {
        // no-op for now
      }}
    />
  )
}

export default NewQuestion
