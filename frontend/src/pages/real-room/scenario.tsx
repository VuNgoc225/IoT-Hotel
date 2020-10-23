import {ButtonCircle} from "../../components/shared/button-circle";
import React from "react";

export type ScenarioProps = {
  scenario: IScenario
}

export const Scenario = (
  props: ScenarioProps
) => {
  const onClickScenario = () => {
    console.log("onClickScenario")
  }
  return (
    <div className="col-4 d-flex justify-content-center">
      <ButtonCircle
        text={props.scenario.name}
        color={props.scenario.color}
        borderColor={props.scenario.color}
        icon={props.scenario.icon}
        onChange={onClickScenario}
      />
    </div>
  )
}
