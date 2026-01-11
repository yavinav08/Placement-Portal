import { Validators } from "../../../../../utils/validate";
import InputField from "../../../../../components/global/input/CustomInput";
import { Editor } from "react-draft-wysiwyg";
import styles from "./AdditionalDetail.module.css";

const AdditionalDetail = (props) => {
  return (
    <>
      <div className="flex">
        <div>
          <div className="font-bold text-sm mt-2 text-[#353B47]">
            Title (type of additional details required from students)
          </div>
          <InputField
            key={2}
            value={props.title}
            // isRequired={true}
            placeholder={
              "Ex. Filling an additional form, Registering in company website, etc."
            }
            type={"text"}
            // validators={[
            //   {
            //     check: Validators.required,
            //     message: "This field is required",
            //   },
            // ]}
            extraProps={{ disabled: !props.editable }}
            onEventChange={(e) => {
              props.handleChange(e, props.index);
            }}
            name="title"
            classNameDiv="mt-2"
            classNameError="block text-red-500"
            classNameInput="w-full rounded border border-slate-500 max-w-[624px] h-10 focus:outline-none focus: border-slate-500 px-2"
            classNameLabel="font-semibold block pb-1"
          />
        </div>
      </div>

      <div className="flex flex-col mt-8">
        <div className="font-bold mb-1 text-[#353B47]">
          Description of the additional details required
          <span className="text-red-500"> *</span>
        </div>
        <div>
          <Editor
            wrapperClassName="w-full border-solid border-2  min-h-[150px] max-h-[300px] max-w-lg  rounded-md"
            editorClassName="mx-2 h-[150px]"
            toolbarClassName="mb-1"
            editorState={props.editorState}
            placeholder={
              "Describe the additional details/links required and the process to do it."
            }
            value={props.description}
            toolbar={{
              options: ["inline", "list"],
              inline: { options: ["bold", "italic", "underline"] },
              list: {
                inDropdown: false,
                className: undefined,
                component: undefined,
                dropdownClassName: undefined,
                options: ["ordered"],
              },
              textAlign: { inDropdown: true },
              link: { inDropdown: true },
              history: { inDropdown: true },
            }}
            name="description"
            onEditorStateChange={(e) => {
              props.handleDescriptionChange(e, props.index);
            }}
          />
        </div>
      </div>
      <hr className="my-6"></hr>
    </>
  );
};

export default AdditionalDetail;
