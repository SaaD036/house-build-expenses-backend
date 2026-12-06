# Classic Redux & API Integration Architecture Rules

When adding any new API endpoint, state slice, or connecting a React component to the Redux store in `house-build-expenses-backend/frontend/src/`, strictly follow this Classic Redux pattern. **NEVER** use Redux Toolkit (`@reduxjs/toolkit`), `createSlice`, `useSelector`, or `useDispatch`.

---

## Step 1: Register API Endpoint (`house-build-expenses-backend/frontend/src/Redux/apiServices/APIs/`)

- Define the endpoint path and HTTP method inside the appropriate module file under `house-build-expenses-backend/frontend/src/Redux/apiServices/APIs/`.
- **Exact Format:**
    ```json
    {
        "ENDPOINT_KEY": {
            "path": "/module/endpoint-path",
            "method": "GET | POST | PUT | PATCH | DELETE"
        }
    }
    ```

## Step 2: Declare Action Type & State Interface (`house-build-expenses-backend/frontend/src/Redux/types/`)

- Export uppercase snake_case action type constants and update the module's state interface (`DomainReducerStateType`) in `house-build-expenses-backend/frontend/src/Redux/types/`.
- **Exact Format:**
    ```typescript
    export const ACTION_TYPE = 'ACTION_TYPE';
    ```

## Step 3: Update Reducer (`house-build-expenses-backend/frontend/src/Redux/reducers/`)

- Update `initialState` and the module's reducer function inside the relevant file under `house-build-expenses-backend/frontend/src/Redux/reducers/` using explicit `if (type === ACTION_TYPE)` checks returning a new immutable state object.
- **Exact Pattern:**

    ```typescript
    const reducer = (
        state = initialState,
        action: { type: string; payload: Partial<DomainReducerStateType> } // e.g., HouseReducerStateType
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

- If creating a new reducer file, register it in `house-build-expenses-backend/frontend/src/Redux/reducers/index.ts`.

## Step 4: Create Thunk Action (`house-build-expenses-backend/frontend/src/Redux/actions/`)

- Import `Dispatch` from `'redux'` and create asynchronous thunk action functions in the corresponding file under `house-build-expenses-backend/frontend/src/Redux/actions/`.
- **Exact Pattern:**

    ```typescript
    import { Dispatch } from 'redux';

    type DispatchType = Dispatch<{ type: string; payload: Partial<DomainReducerStateType> }>;

    export const actionMethodName =
        (params1: Params1Type) =>
        async (dispatch: DispatchType): Promise<boolean> => {
            try {
                // Call API service & validate response
                // Dispatch { type, payload }
                return true;
            } catch (error) {
                // Handle error toast
                return false;
            }
        };
    ```

## Step 5: Call the API and Extract Data (`house-build-expenses-backend/frontend/src/Redux/actions/`)

- Build the URL using `buildURL` from `house-build-expenses-backend/frontend/src/Redux/apiServices/buildURL.ts`.
    - **Signature:** `(path: string, variables: any = {}, params: any = {})` (`variables` = path params, `params` = query params).
- Call `callAxiosAPI` from `house-build-expenses-backend/frontend/src/Redux/apiServices/calAPPI.ts` using this exact format (pass `FormData` directly in `data` when uploading files/images):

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
    1. Destructure `HTTP_STATUS_CODE` from `house-build-expenses-backend/frontend/src/Constants/HTTP.ts` at the beginning of the `try` block.
    2. Check `status` first: if `status === HTTP_STATUS_CODE.UNAUTHENTICATED || status === HTTP_STATUS_CODE.UNAUTHORIZED`, throw `ValidationError` (imported from `house-build-expenses-backend/frontend/src/ErrorHandlers/ValidationError.ts`) with a proper message for inaccessible resources.
    3. For `HTTP_STATUS_CODE.NOT_FOUND`, throw `ValidationError` with a proper not-found message.
    4. Check boolean flags & fallback status: `if (!success || status >= 400)`, throw `ValidationError` with `message || 'Something went wrong'`.
    5. In the `catch` block, trigger an error toast via `initiateToast` from `house-build-expenses-backend/frontend/src/Components/Custom/CustomToast/index.tsx`:
        ```typescript
        catch (error) {
            if (error instanceof Error) {
                initiateToast({
                    type: 'error',
                    message: error.message.toString(),
                });
            }
            return false;
        }
        ```
    6. For `POST`, `PUT`, `PATCH`, and `DELETE` requests, trigger a success toast (`initiateToast({ type: 'success', message })`) after a successful API call.

## Step 6: Connect Component via `connect` HOC (`react-redux`)

- Connect components to the Redux store strictly using `connect(mapStateToProps, mapDispatchToProps)(ComponentName)` from `react-redux` with `ConnectedProps` typing.
- **Exact Pattern:**

    ```typescript
    import { connect, ConnectedProps } from 'react-redux';
    import { RootState } from '{proper-path}/Redux/reducers';

    const mapStateToProps = (state: RootState) => ({
        // map required state slices (e.g., state.house.createHouseCount)
    });

    const mapDispatchToProps = {
        // map action creators
    };

    const connector = connect(mapStateToProps, mapDispatchToProps);
    type PropsFromRedux = ConnectedProps<typeof connector>;

    export default connector(ComponentName);
    ```

## Token-Saving Rule

- Read ONLY the target module files (`APIs/<module>`, `types/<module>`, `reducers/<module>`, `actions/<module>`) using the exact prefix `house-build-expenses-backend/frontend/src/` and never scan unrelated Redux files or run terminal directory commands.
