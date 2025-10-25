import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import Textarea from "../../ui/Textarea";
import { useForm } from "react-hook-form";
import FormRow from "../../ui/FormRow";
import { useCreateState } from "./useCreateState";
import { useEditState } from "./useEditState";

function CreateStateForm({ stateToEdit = {}, onCloseModal }) {
  const { isCreating, createState } = useCreateState();
  const { isEditing, editState } = useEditState();

  const isWorking = isCreating || isEditing;
  const { id: editId, ...editValues } = stateToEdit;
  const isEditSession = Boolean(editId);

  const { register, handleSubmit, reset, getValues, formState } = useForm({
    defaultValues: isEditSession ? editValues : {},
  });
  const { errors } = formState;

  function onSubmit(data) {
    const image = typeof data.image === "string" ? data.image : data.image[0];
    if (isEditSession)
      editState(
        { newStateData: { ...data, image }, id: editId },
        {
          onSuccess: (data) => {
            reset();
            onCloseModal?.();
          },
        }
      );
    else
      createState(
        { ...data, image: image },
        {
          onSuccess: (data) => {
            reset();
            onCloseModal?.();
          },
        }
      );
  }
  function onError(errors) {
    console.log(errors);
  }

  return (
    <Form
      onSubmit={handleSubmit(onSubmit, onError)}
      type={onCloseModal ? "modal" : "regular"}
    >
      <FormRow
        label="Tên tình trạng đơn hàng"
        error={errors?.stateName?.message}
      >
        <Input
          type="text"
          id="stateName"
          disabled={isWorking}
          {...register("stateName", {
            required: "Hãy nhập tên tình trạng đơn hàng",
          })}
        />
      </FormRow>

      <FormRow label="Mô tả" error={errors?.description?.message}>
        <Textarea
          type="number"
          id="description"
          disabled={isWorking}
          defaultValue=""
          {...register("description", {
            required: "Hãy nhập mô tả",
          })}
        />
      </FormRow>

      <FormRow>
        <Button
          variations="secondary"
          type="reset"
          onClick={() => onCloseModal?.()}
        >
          Hủy bỏ
        </Button>
        <Button disabled={isWorking}>
          {isEditSession ? "Chỉnh sửa trạng thái" : "Create new state"}
        </Button>
      </FormRow>
    </Form>
  );
}

export default CreateStateForm;
