import MultipleChoice from "./MultipleChoice";
import DragMatch from "./DragMatch";
import multipleChoiceData from "./data/multipleChoiceData.json";
import dragMatchData from "./data/dragMatchData.json";

const testType = ["multipleChoice", "dragMatch"];

const errorHandler = (testType: string, message: string) => {
  console.error(`${testType}::${message}`);

  return (
    <strong>
      <span style={{ color: "red" }}>
        Test type item not available at this time.
      </span>
    </strong>
  );
};

let questions;

export default function ModuleReviewLoader(props) {
  if (props.testType == null || props.testKey == null) {
    return errorHandler(
      "Module-Review-01",
      "Invalid test type or key attribute values."
    );
  }

  if (!testType.includes(props.testType)) {
    return errorHandler(
      "Module-Review-02",
      `Test type: [${props.testType}] does not exist.`
    );
  }

  const genericMessage = `Test type: [${props.testType}] Test key: [${props.testKey}]`;

  if (props.testType == "multipleChoice") {
    questions = multipleChoiceData[props.testKey];

    if (typeof questions == "undefined") {
      return errorHandler(
        "Module-Review-20",
        `${genericMessage} questions is undefined.`
      );
    }

    if (questions.length == 0) {
      return errorHandler(
        "Module-Review-21",
        `${genericMessage} questions is empty.`
      );
    }

    questions = shuffleArray(questions);

    for (const index in questions) {
      questions[index].options = shuffleArray(questions[index].options);
    }
  } else if (props.testType == "dragMatch") {
    questions = dragMatchData[props.testKey];

    if (typeof questions == "undefined") {
      return errorHandler(
        "Module-Review-30",
        `${genericMessage} questions is undefined.`
      );
    }

    if (typeof questions.sourceLabel == "undefined") {
      return errorHandler(
        "Module-Review-31",
        `${genericMessage} questions.sourceLabel is undefined.`
      );
    }

    if (questions.sourceLabel.length == 0) {
      return errorHandler(
        "Module-Review-32",
        `${genericMessage} questions.sourceLabel is blank.`
      );
    }

    if (typeof questions.initialItems == "undefined") {
      return errorHandler(
        "Module-Review-33",
        `${genericMessage} questions.initialItems is undefined.`
      );
    }

    if (questions.initialItems.length == 0) {
      return errorHandler(
        "Module-Review-34",
        `${genericMessage} questions.initialItems is empty.`
      );
    }

    questions.initialItems = shuffleArray(questions.initialItems);

    if (typeof questions.targets == "undefined") {
      return errorHandler(
        "Module-Review-35",
        `${genericMessage} questions.targets is undefined.`
      );
    }

    if (questions.targets.length == 0) {
      return errorHandler(
        "Module-Review-36",
        `${genericMessage} questions.targets is empty.`
      );
    }

    questions.targets = shuffleArray(questions.targets);
  }

  // All good here...
  if (props.testType == "multipleChoice") {
    return <MultipleChoice questions={questions}></MultipleChoice>;
  } else if (props.testType == "dragMatch") {
    return <DragMatch questions={questions}></DragMatch>;
  }
}

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
