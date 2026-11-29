# Classic Redux & API Integration Architecture Rules

When adding any new API endpoint, state slice, or connecting a React component to the Redux store in `frontend/src/`, strictly follow this Classic Redux pattern. **NEVER** use Redux Toolkit (`@reduxjs/toolkit`), `createSlice`, `useSelector`, or `useDispatch`.

---

## Step 1: Register API Endpoint (`frontend/src/Redux/apiServices/APIs/`)

- Define the endpoint path and HTTP method inside the appropriate module file under `frontend/src/Redux/apiServices/APIs/`.
- **Exact Format:**
    ```json
    {
        "ENDPOINT_KEY": {
            "path": "/module/endpoint-path",
            "method": "GET | POST | PUT | PATCH | DELETE"
        }
    }
    ```

## Step 2: Declare Action Type & State Interface (`frontend/src/Redux/types/`)

- Export uppercase snake_case action type constants and update the module's state interface (`ReducerType`) in `frontend/src/Redux/types/`.
- **Exact Format:**
    ```typescript
    export const ACTION_TYPE = 'ACTION_TYPE';
    ```

## Step 3: Update Reducer (`frontend/src/Redux/reducers/`)

- Update `initialState` and the module's reducer function inside the relevant file under `frontend/src/Redux/reducers/` using explicit `if (type === ACTION_TYPE)` checks returning a new immutable state object.
- **Exact Pattern:**

    ```typescript
    const reducer = (
        state = initialState,
        action: { type: string; payload: Partial<DomainReducerStateType> } // for house, DomainReducerStateType will be HouseReducerStateType
    ) => {
        const { type, payload } = action;

        if (type === ACTION_TYPE) {
            return {
                ...state,
                // updated fields
            };
        }

        return state;
    };
    ```

- If creating a new reducer file, register it in `frontend/src/Redux/reducers/index.ts`.

## Step 4: Create Thunk Action (`frontend/src/Redux/actions/`)

- Create asynchronous thunk action functions in the corresponding file under `frontend/src/Redux/actions/` using `DispatchType`.
- **Exact Pattern:**

    ```typescript
    type DispatchType = Dispatch<{ type: string; payload: Partial<DomainReducerStateType> }>;

    export const actionMethodName = (params1: Params1Type) => async (dispatch: DispatchType) => {
        // Call API service
        // Handle loading/errors consistently with sibling actions
        // Dispatch { type, payload }
    };
    ```

## Step 5: Call the API and Extract Data (`frontend/src/Redux/actions/`)

- Build the URL using `buildURL` from `frontend/src/Redux/apiServices/buildURL.ts`.
    - **Signature:** `(path: string, variables: any = {}, params: any = {})`
    - Here `variables` are path params and `params` are query params.
- Call `callAxiosAPI` from `frontend/src/Redux/apiServices/calAPPI.ts` using this exact format (pass `FormData` directly in `data` when uploading files/images):

    ```typescript
    const { status, data } = await callAxiosAPI({
        url,
        method,
        data: payloadData,
    });

    const { success, message, data: responseData } = data;
    ```

- Expected `data` response format:
    ```json
    {
        "success": true,
        "statusCode": 200,
        "message": "House count fetched",
        "data": {
            // returned data
        }
    }
    ```
- **Validation & Error Handling Rules:**
    1. Use `HTTP_STATUS_CODE` from `frontend/src/Constants/HTTP.ts` for api response validation. At the beginning of try block, destructure it.
    2. Check `status` first: if `status` is equal to HTTP_STATUS_CODE.UNAUTHENTICATED or HTTP_STATUS_CODE.UNAUTHORIZED, throw `ValidationError`(imported from`frontend/src/ErrorHandlers/ValidationError.ts`) with proper message for unaccessible resource.
    3. For HTTP_STATUS_CODE.NOT_FOUND, throw `ValidationError` with proper not found message.
    4. Check boolean flags & fallback status: `if (!success || status >= 400)`, throw `ValidationError` with `message || 'Something went wrong'`
    5. In the `catch` block, trigger an error toast via `initiateToast` from `frontend/src/Components/Custom/CustomToast/index.tsx`:
        ```typescript
        catch (error) {
            if (error instanceof Error) {
                initiateToast({
                    type: 'error',
                    message: error.message.toString(),
                });
            }
        }
        ```
    6. For `POST`, `PUT`, `PATCH`, and `DELETE` requests, trigger a success toast (`initiateToast({ type: 'success', message })`) after a successful API call.

## Step 6: Connect Component via `connect` HOC (`react-redux`)

- Connect components to the Redux store strictly using `connect(mapStateToProps, mapDispatchToProps)(ComponentName)` from `react-redux` with `ConnectedProps` typing.
- **Exact Pattern:**

    ```typescript
    import { connect, ConnectedProps } from 'react-redux';
    import { ReducerStateType } from '{proper-path}/Redux/reducers';

    const mapStateToProps = (state: ReducerStateType) => ({
        // map required state slices
    });

    const mapDispatchToProps = {
        // map action creators
    };

    const connector = connect(mapStateToProps, mapDispatchToProps);
    type PropsFromRedux = ConnectedProps<typeof connector>;

    export default connector(ComponentName);
    ```

## Token-Saving Rule

- Read ONLY the target module files (`APIs/<module>`, `types/<module>`, `reducers/<module>`, `actions/<module>`) and never scan unrelated Redux files.
